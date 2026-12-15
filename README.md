# herdr-layout-danji

[Herdr](https://herdr.dev) 사이드바를 픽셀 아파트로 바꾸는 레이아웃입니다. 스페이스마다 한 층씩 생기고, 코딩 에이전트들이
입주민으로 삽니다. 맨 위층에는 Claude Code 비서가 살아요. 밥도 주고 재울 수 있습니다.

A Herdr layout that turns the sidebar into a pixel apartment building: a floor per space, your coding
agents as residents, and a Claude Code secretary living on the top floor.

![Danji](preview.png)

## 설치

```sh
git clone https://github.com/danmin20/herdr-layout-danji && cd herdr-layout-danji
./install.sh --switch
```

기존 설정은 `~/.config/herdr-app/backups/`에 백업해 두고, 겹치는 단축키가 있으면 물어봅니다. `--dry-run`으로 미리 볼 수 있어요.
Herdr 에이전트한테 "github.com/danmin20/herdr-layout-danji 레이아웃 추가해줘"라고 해도 됩니다.
사이드바에 아파트만 넣고 싶다면 모드 [herdr-mod-danji](https://github.com/danmin20/herdr-mod-danji)를 쓰세요.

필요한 것:

- 비서: `claude` CLI
- PR 패널: 로그인된 `gh`
- Jira 패널: `~/.zshrc`에 `JIRA_HOST`, `JIRA_EMAIL`, `JIRA_API_TOKEN`
- 사용량 막대: macOS에서 Claude Code 로그인. 키체인에 있는 토큰으로 Anthropic 사용량 API를 부릅니다.
- 닫은 Claude 탭을 같은 세션으로 다시 열기: `jq`, 그리고 `~/.claude/settings.json`에 아래 훅. 없으면 새 Claude로 열립니다.

  ```json
  "hooks": {
    "SessionStart": [{ "hooks": [{ "type": "command", "command": "~/.config/herdr-app/mods/reopen-tab/claude-session-label.sh" }] }],
    "SessionEnd": [{ "hooks": [{ "type": "command", "command": "~/.config/herdr-app/mods/reopen-tab/claude-session-label.sh" }] }]
  }
  ```

## 들어 있는 것

**danji** 사이드바 아파트. 서울, 한국 시골, 제주, 도쿄, 삿포로, 일본 시골, 홍콩, 라스베이거스, 뉴욕, 런던, 파리, 프라하, 산토리니,
레이캬비크 중에 고르면 건물과 풍경이 바뀝니다.
하늘은 실제 해 뜨고 지는 시간을, 계절은 날짜를 따라갑니다. 에이전트가 일하면 책상에, 내 확인이 필요하면 머리 위에 "!",
쉬면 침대에 가 있어요. 층을 오른쪽 클릭하면 이름을 바꿀 수 있습니다.

![Status at a glance](docs/status.png)

![Fourteen towns](docs/towns.png)

**assistant** 늘 켜져 있는 Claude Code 비서. 아침 브리핑을 해 주고, 다른 세션이 끝나거나 나를 기다리면 알려 줍니다.
비서를 클릭하면 대화, 침대·책상·식탁을 클릭하면 그리로 가서 자고 일하고 밥을 먹어요. 방은 건물에 맞춰 한국 집, 일본 집,
한옥, 호텔 방 같은 식으로 바뀝니다.

**face-editor** 비서 얼굴 그림판. 남자·여자·고양이·강아지 중에 고르고 그 위에 직접 칠할 수 있습니다.

**usage** Claude와 Codex 요금제의 5시간·주간 사용량 막대. Codex는 `codex` 명령이 있을 때만 보입니다.

**github-prs**, **jira** 내 PR과 내 Jira 이슈 패널. Jira 이슈의 +를 누르면 그 이슈만의 워크트리와 스페이스를
만들고, Claude가 티켓을 읽고 계획부터 제안합니다.

**quickbar**, **model-presets**, **new-tab** 모델·effort 바꾸는 바, 프리셋 창, 새 탭 열 때 에이전트 고르는 창.

**danji-tabs** 탭 바. 탭을 끌면 커서를 따라오고, 지나친 탭들이 옆으로 비켜서 놓일 자리를 보여 줍니다.

**reopen-tab** Cmd-Shift-T로 방금 닫은 탭을 다시 엽니다. 누를 때마다 하나씩 더 이전에 닫은 탭이 열려요. Claude 탭은
같은 세션(`claude --resume`)으로, 다른 탭은 같은 폴더의 셸로 돌아옵니다. 탭 안에서 돌던 프로세스는 닫을 때 끝나므로
대화는 이어지지만 dev 서버 같은 건 다시 켜야 합니다.

화면 문구는 영어입니다. 어떻게 만들어졌는지는 [RECIPE.md](RECIPE.md)에 있어요.

## 다른 레이아웃에 일부만 넣기

`~/.config/herdr-app/layouts/<레이아웃>.json`에 필요한 블록만 넣으면 됩니다.

```jsonc
// 비서 (row/column 노드의 "floating" 목록에)
{ "id": "assistant", "content": { "mod": "assistant" }, "edge": "right", "align": "end", "peek": 58 }

// PR · Jira 패널 (id는 prs, jira 그대로)
{ "id": "prs", "type": "block", "content": { "mod": "github-prs" } }
{ "id": "jira", "type": "block", "content": { "mod": "jira" } }

// 모델 바와 사용량 막대 (28px 높이 row에)
{ "id": "quickbar", "type": "block", "content": { "mod": "quickbar", "props": { "bare": true } }, "size": { "px": 380 } }
{ "id": "usage", "type": "block", "content": { "mod": "usage" }, "size": { "px": 640 } }
```

quickbar에 지금 모델을 띄우려면 `~/.claude/settings.json`의 `statusLine` 명령을
`~/.config/herdr-app/mods/quickbar/claude-status.sh`로 지정하세요.

## 후원

마음에 드셨다면 [GitHub Sponsors](https://github.com/sponsors/danmin20)로 응원해 주세요.
후원은 선택이고, 모든 기능은 앞으로도 무료입니다.

## 라이선스

Apache-2.0
