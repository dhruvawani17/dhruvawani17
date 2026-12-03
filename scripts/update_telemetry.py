"""Update public, non-fork repository metrics using GitHub REST API."""
import json
import os
from pathlib import Path
from urllib.request import Request, urlopen
from datetime import datetime, timezone

USER = 'dhruvawani17'
ROOT = Path(__file__).resolve().parents[1]

def get(path):
    headers = {'Accept': 'application/vnd.github+json', 'User-Agent': 'profile-telemetry', 'X-GitHub-Api-Version': '2022-11-28'}
    if os.environ.get('GH_TOKEN'):
        headers['Authorization'] = 'Bearer ' + os.environ['GH_TOKEN']
    with urlopen(Request('https://api.github.com' + path, headers=headers), timeout=30) as response:
        return json.load(response)

repos = []
for page in range(1, 101):
    batch = get(f'/users/{USER}/repos?type=owner&per_page=100&page={page}')
    repos.extend(r for r in batch if not r['fork'] and not r['private'])
    if len(batch) < 100:
        break
else:
    raise RuntimeError('Pagination limit reached; refusing incomplete metrics')
profile = get(f'/users/{USER}')
langs = {r['language'] for r in repos if r['language']}
body = f'''| Public original repositories | Stars on those repositories | Primary languages | Followers |
| :---: | :---: | :---: | :---: |
| **{len(repos)}** | **{sum(r['stargazers_count'] for r in repos)}** | **{len(langs)}** | **{profile['followers']}** |

<sub>Public GitHub REST API snapshot · {datetime.now(timezone.utc):%Y-%m-%d} UTC. Primary languages count repository-level language labels, not proficiency.</sub>'''
p = ROOT / 'README.md'
s = p.read_text(encoding='utf-8')
a, b = '<!-- TELEMETRY:START -->', '<!-- TELEMETRY:END -->'
assert s.count(a) == s.count(b) == 1
before, rest = s.split(a)
_, after = rest.split(b)
p.write_text(before + a + '\n' + body + '\n' + b + after, encoding='utf-8')
