# 동유 (同遊)

고원 언덕에서 시작하는 온라인 협동 RPG 소개 페이지입니다. 별도 빌드 없이 `index.html`을 열거나 이 폴더에서 아래 명령을 실행해 확인할 수 있습니다.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

- 첫 화면은 `img/art/highland.webp`와 세로용 `img/art/highland-mobile.webp` 중 하나를 표시합니다. 제목은 `img/art/dongyu.svg`입니다.
- [게임 화면 세 장](SHOTS.md)은 화살표 버튼, 키보드 방향키, 터치로 넘깁니다. 플랫폼별 준비 상태 위에 초대 요청 버튼이 있습니다.
- 초대 신청 폼을 연결할 때는 `index.html`의 `a.invite`에 있는 `href`만 바꿉니다.
- `css/site.css`에서 여덟 칸짜리 캐릭터 그림을 움직입니다. 기기의 동작 줄이기 설정을 따릅니다.
- 제목과 소개 문구는 [Hahmlet](fonts/OFL-Hahmlet.txt) 글꼴을 사용합니다. 글자가 바뀌면 원본 가변 글꼴에서 필요한 글자를 다시 추립니다.

```sh
pyftsubset Hahmlet-Variable.ttf --text-file=index.html --flavor=woff2 --layout-features='*' --output-file=fonts/hahmlet-subset.woff2
```
