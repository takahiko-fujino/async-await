/**
 * 一定時間ブロッキングする同期関数。
 * - メインスレッドをブロックするため、UI が停止します。
 *
 * @returns {{blockedFor: number}} ブロックしたミリ秒数を持つオブジェクト
 */
export function heavySync() {
    // 指定したミリ秒だけブロッキングする（CPUを使って待機）
    const durationMs = 10000;
    const end = Date.now() + durationMs;
    // ループ中に軽い計算を行いCPUを回し続ける
    while (Date.now() < end) {
        // 無意味な計算でCPUを消費
        Math.sqrt(Math.random() * Number.MAX_SAFE_INTEGER);
    }
    return { blockedFor: durationMs };
}

/**
 * 一定時間待機する非同期関数。
 * - Promise が解決されるまで await で待つことができます。
 * - 内部では setTimeout を使用して指定時間後に解決します。
 *
 * @returns {Promise<void>} 解決時に値は返しません
 */
export async function heavyAsync() {
    // 10秒後に解決
    await new Promise(resolve => setTimeout(resolve, 10000));
}

/**
 * まず重い同期処理（heavySync）を実行し、その後に指定時間だけ非同期に待機する関数。
 * - heavySync が完了するまでメインスレッドをブロックします。
 * - heavySync の後に追加の非同期遅延が入ります。
 *
 * @returns {Promise<void>} 解決時に値は返しません
 */
export async function heavySyncAsync() {
    heavySync();
    // 2秒後に解決
    await new Promise(resolve => setTimeout(resolve, 2000));
}

/**
 * まず非同期で短時間待機し（非同期で待機＝イベントループを解放）、
 * その後に重い同期処理（heavySync）を実行する関数。
 * - await による待機中はメインスレッドはブロックされません。
 * - await 解決後に heavySync を実行するため、その時点でメインスレッドがブロックされます。
 *
 * @returns {Promise<void>} 解決時に値は返しません
 */
export async function asyncHeavySync() {
    await new Promise(resolve => setTimeout(resolve, 2000));
    // 2秒後に解決されたのち実行
    heavySync();
}
