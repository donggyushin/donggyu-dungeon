# 동규던전 소개 페이지

빌드 도구 없는 정적 페이지입니다. `index.html`, `css/site.css`, `js/site.js`와 `img/`, `fonts/`만 있습니다.

## 로컬에서 보기

```sh
python3 -m http.server 8000
```

## 고칠 때

- 사진을 바꾸려면 [SHOTS.md](SHOTS.md)를 보십시오. 파일 이름은 고정입니다.
- 제목 글꼴(`fonts/hahmlet-subset.woff2`)에는 페이지에 쓰인 글자만 들어 있습니다. 제목이나 본문에 새 글자를 쓰면 글꼴을 다시 줄여야 합니다. 원본은 [Hahmlet](https://github.com/hyper-type/hahmlet)(SIL OFL 1.1)입니다.

  ```sh
  pyftsubset Hahmlet-Variable.ttf --text-file=<페이지 글자 목록> --flavor=woff2 --layout-features='*' --output-file=fonts/hahmlet-subset.woff2
  ```

- 움직이는 도트(`img/sprite/*-idle.webp`)는 8칸짜리 가로 띠입니다. 칸 크기는 `index.html`의 `--fw`, `--fh`에 적습니다.
