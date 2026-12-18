# Tokopedia Play · Video shopping prototype

A GIGIH 3.0 Fullstack Track assignment built with React, Ant Design and a local Express API. Search videos, open a product list and post comments on desktop or mobile.

![Desktop view](docs/desktop.png)

[Mobile screenshot](docs/mobile.png)

## Run locally

Start [the paired API](https://github.com/rizkyyusfian/tokopediaplay) with local MongoDB on port 27018. In the API directory, run `node demo.cjs` once for sample data. In this frontend directory, use Node 24 and Python 3.

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 3102 --bind 127.0.0.1 -d build
```

Open [the local demo](http://127.0.0.1:3102/). Both desktop and mobile views were checked in Chrome. This prototype uses the legacy Create React App toolchain and still has build warnings.

## Try it

Search for **Melati**, open the video and post a sample comment as a guest. To try login, create a synthetic user through the API registration route. The browser keeps the returned profile in session storage. Comments are public and their display names are editable. Login alone cannot establish comment ownership.

The three sample cards use an example YouTube embed and placeholder product links. Watching video requires internet access. The UI has no checkout. Under the simple static server, start at the home page and use in-app navigation. Refreshing a nested URL requires a server with SPA fallback. Direct video links without navigation state return home.

## License

[MIT](LICENSE)

## Author

Muhammad Rizky Yusfian Yusuf ([@rizkyyusfian](https://github.com/rizkyyusfian)). [MIT](LICENSE) covers original contributions only. Third-party assets, datasets and dependencies retain their own terms.
