import './style.css'
import { heavySync, asyncHeavySync, heavySyncAsync, heavyAsync } from "./async.js";

document.querySelector('#app').innerHTML = `
  <div>
    <p id="counter"></p>
    <div id="sync">
      <h4> 重い同期関数 </h4>
      <button id="non-await">non await</button>
      <button id="await">await</button>
    </div>
    <div id="async">
    <h4> 重い非同期関数 </h4>
      <button id="non-await">non await</button>
      <button id="await">await</button>
    </div>
    <div id="sync-async">
      <h4> 重い同期処理を含む非同期関数：先に重い同期処理を実行</h4>
      <button id="non-await">non await</button>
      <button id="await">await</button>
    </div>
    <div id="async-sync">
      <h4> 重い同期処理を含む非同期関数：先に非同期処理を実行 </h4>
      <button id="non-await">non await</button>
      <button id="await">await</button>
    </div>
  </div>
`

const syncContainer = document.querySelector('#sync');
// 使い捨てのプロジェクトなので存在するかの検証はしない
const syncNon = syncContainer.querySelector('button#non-await');
const syncAwait = syncContainer.querySelector('button#await');

syncNon?.addEventListener('click', () => {
    // 重い同期処理を実行するため、UIブロックが発生
    heavySync();
    alert('finish click event!');
});

syncAwait?.addEventListener('click', async () => {
    // 重い同期処理を実行するため、UIブロックが発生
    await heavySync();
    alert('finish click event! \n同期関数に await を付けて呼び出しても、後続の処理のタイミングは変わらない。');
});

const asyncContainer = document.querySelector('#async');
const asyncNon = asyncContainer.querySelector('button#non-await');
const asyncAwait = asyncContainer.querySelector('button#await');

asyncNon.addEventListener('click', () => {
    // heavyAsyncは非同期なのでUIブロックは発生しない。
    heavyAsync();
    alert('finish click event! \nawait がないため、後続のalertは await が制御を返した後に直ちに実行される。');
});

asyncAwait.addEventListener('click', async () => {
    // heavyAsyncは非同期なのでUIブロックは発生しない。
    await heavyAsync();
    alert('finish click event! \nawait があるため、後続のalertは Promise が解決された後に実行される。');
});

const syncAsyncContainer = document.querySelector('#sync-async');
const syncAsyncNon = syncAsyncContainer.querySelector('button#non-await');
const syncAsyncAwait = syncAsyncContainer.querySelector('button#await');

syncAsyncNon.addEventListener('click', () => {
    // 重い同期処理を実行するため、UIブロックが発生
    heavySyncAsync();
    alert('finish click event!\nawait がないため、後続のalertは await が制御を返した後に直ちに実行される。');
});

syncAsyncAwait?.addEventListener('click', async () => {
    // 重い同期処理を実行するため、UIブロックが発生
    await heavySyncAsync();
    alert('finish click event! \nawait があるため、後続のalertは Promise が解決された後に実行される。');
});

const asyncSyncContainer = document.querySelector('#async-sync');
const asyncSyncNon = asyncSyncContainer.querySelector('button#non-await');
const asyncSyncAwait = asyncSyncContainer.querySelector('button#await');

asyncSyncNon.addEventListener('click', () => {
    // 重い同期処理を実行するため、UIブロックが発生
    asyncHeavySync();
    // Promiseを解決した後にasyncHeavySyncの後続処理が続行され、UIブロックが発生する。
    alert('finish click event! \nawait がないため、後続のalertは await が制御を返した後に直ちに実行される。');
});

asyncSyncAwait.addEventListener('click', async () => {
    // 重い同期処理を実行するため、UIブロックが発生
    await asyncHeavySync();
    alert('finish click event! \nawait があるため、後続のalertは Promise が解決された後に実行される。');
});

const counterEl = document.querySelector('#counter');
let count = 0;
counterEl.textContent = String(count);
setInterval(() => {
    count += 1;
    counterEl.textContent = String(count);
}, 1000);
