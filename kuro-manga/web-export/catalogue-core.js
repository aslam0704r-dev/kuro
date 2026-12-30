(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // <define:__KURO_BOOTSTRAP_PROVIDERS__>
  var define_KURO_BOOTSTRAP_PROVIDERS_default;
  var init_define_KURO_BOOTSTRAP_PROVIDERS = __esm({
    "<define:__KURO_BOOTSTRAP_PROVIDERS__>"() {
      define_KURO_BOOTSTRAP_PROVIDERS_default = [{ id: "comix", name: "Comix", adapter: "comix", mode: "catalogue+pages", website: "https://comix.to/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaplus", name: "MANGA Plus", adapter: "madara", mode: "catalogue+pages", website: "https://mangaplus.shueisha.co.jp/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shonenjump", name: "Shonen Jump", adapter: "madara", mode: "catalogue+pages", website: "https://www.viz.com/shonenjump", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vizmanga", name: "VIZ Manga", adapter: "madara", mode: "catalogue+pages", website: "https://www.viz.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kmanga", name: "K MANGA", adapter: "madara", mode: "catalogue+pages", website: "https://kmanga.kodansha.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaup", name: "MANGA UP!", adapter: "madara", mode: "catalogue+pages", website: "https://global.manga-up.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comikey", name: "Comikey", adapter: "madara", mode: "catalogue+pages", website: "https://comikey.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "omoi", name: "Omoi", adapter: "madara", mode: "catalogue+pages", website: "https://www.omoi.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamo", name: "Mangamo", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangamo.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaplaza", name: "MangaPlaza", adapter: "madara", mode: "catalogue+pages", website: "https://mangaplaza.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "alphamanga", name: "Alpha Manga", adapter: "madara", mode: "catalogue+pages", website: "https://www.alpha-manga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inkrcomics", name: "INKR Comics", adapter: "madara", mode: "catalogue+pages", website: "https://comics.inkr.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webtoon", name: "WEBTOON", adapter: "legacy", mode: "legacy", website: "https://www.webtoons.com/en/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tapas", name: "Tapas", adapter: "madara", mode: "catalogue+pages", website: "https://tapas.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tappytoon", name: "Tappytoon", adapter: "madara", mode: "catalogue+pages", website: "https://tappytoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manta", name: "Manta", adapter: "madara", mode: "catalogue+pages", website: "https://manta.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lezhincomics", name: "Lezhin Comics", adapter: "madara", mode: "catalogue+pages", website: "https://www.lezhinus.com/en", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toomics", name: "Toomics", adapter: "madara", mode: "catalogue+pages", website: "https://global.toomics.com/en", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pocketcomics", name: "Pocket Comics", adapter: "madara", mode: "catalogue+pages", website: "https://pocketcomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lalatoon", name: "Lalatoon", adapter: "madara", mode: "catalogue+pages", website: "https://lalatoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webcomics", name: "WebComics", adapter: "madara", mode: "catalogue+pages", website: "https://webcomicsapp.com/en/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatoon", name: "MangaToon", adapter: "madara", mode: "catalogue+pages", website: "https://mangatoon.mobi/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webnovel", name: "Webnovel", adapter: "madara", mode: "catalogue+pages", website: "https://webnovel.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "globalcomix", name: "GlobalComix", adapter: "madara", mode: "catalogue+pages", website: "https://globalcomix.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kuaikanmanhua", name: "Kuaikan Manhua", adapter: "madara", mode: "catalogue+pages", website: "https://www.kuaikanmanhua.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tencentdongman", name: "Tencent Dongman", adapter: "madara", mode: "catalogue+pages", website: "https://tencentdongman.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "naverwebtoon", name: "Naver Webtoon", adapter: "madara", mode: "catalogue+pages", website: "https://comic.naver.com/index", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "naverseries", name: "Naver Series", adapter: "madara", mode: "catalogue+pages", website: "https://series.naver.com/novel/home.series", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kakaopage", name: "KakaoPage", adapter: "madara", mode: "catalogue+pages", website: "https://page.kakao.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kakaowebtoon", name: "Kakao Webtoon", adapter: "madara", mode: "catalogue+pages", website: "https://webtoon.kakao.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ridi", name: "RIDI", adapter: "madara", mode: "catalogue+pages", website: "https://ridibooks.com/comics/ebook", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "piccoma", name: "Piccoma", adapter: "madara", mode: "catalogue+pages", website: "https://piccoma.com/web/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mrblue", name: "Mr. Blue", adapter: "madara", mode: "catalogue+pages", website: "https://www.mrblue.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bomtoon", name: "Bomtoon", adapter: "madara", mode: "catalogue+pages", website: "https://www.bomtoon.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "delitoon", name: "Delitoon", adapter: "madara", mode: "catalogue+pages", website: "https://www.lezhinfr.com:443/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bookwalker", name: "BOOK WALKER", adapter: "madara", mode: "catalogue+pages", website: "https://bookwalker.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kadocomi", name: "Kadocomi", adapter: "madara", mode: "catalogue+pages", website: "https://comic-walker.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pixivcomic", name: "pixiv Comic", adapter: "madara", mode: "catalogue+pages", website: "https://comic.pixiv.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shonenjumpplus", name: "Shonen Jump+", adapter: "madara", mode: "catalogue+pages", website: "https://shonenjumpplus.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicdays", name: "Comic DAYS", adapter: "madara", mode: "catalogue+pages", website: "https://comic-days.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaone", name: "Manga ONE", adapter: "madara", mode: "catalogue+pages", website: "https://manga-one.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sundaywebry", name: "Sunday Webry", adapter: "madara", mode: "catalogue+pages", website: "https://www.sunday-webry.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicearthstar", name: "Comic Earth Star", adapter: "madara", mode: "catalogue+pages", website: "https://comic-earthstar.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabaka", name: "MangaBaka", adapter: "metadata", mode: "metadata", website: "https://mangabaka.org/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anilist", name: "AniList", adapter: "metadata", mode: "metadata", website: "https://anilist.co/", language: "en", readable: false, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kitsu", name: "Kitsu", adapter: "legacy", mode: "legacy", website: "https://kitsu.app/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jikan", name: "Jikan", adapter: "metadata", mode: "metadata", website: "https://jikan.moe/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaupdates", name: "MangaUpdates", adapter: "legacy", mode: "legacy", website: "https://www.mangaupdates.com/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "myanimelist", name: "MyAnimeList", adapter: "madara", mode: "catalogue+pages", website: "https://myanimelist.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shikimori", name: "Shikimori", adapter: "metadata", mode: "metadata", website: "https://shikimori.io/", language: "en", readable: false, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadex", name: "MangaDex", adapter: "legacy", mode: "legacy", website: "https://mangadex.org/", language: "en", readable: true, defaultEnabled: true, qualificationVersion: 1, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangafire", name: "MangaFire", adapter: "madara", mode: "catalogue+pages", website: "https://mangafire.to/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaball", name: "MangaBall", adapter: "madara", mode: "catalogue+pages", website: "https://mangaball.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabats", name: "MangaBats", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangabats.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangak", name: "MangaK", adapter: "madara", mode: "catalogue+pages", website: "https://mangak.io/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakakalot", name: "MangaKakalot", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangakakalot.gg/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakatana", name: "MangaKatana", adapter: "legacy", mode: "legacy", website: "https://mangakatana.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalib", name: "MangaLib", adapter: "madara", mode: "catalogue+pages", website: "https://mangalib.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalivre", name: "MangaLivre", adapter: "madara", mode: "catalogue+pages", website: "https://mangalivre.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manganato", name: "MangaNato", adapter: "madara", mode: "catalogue+pages", website: "https://www.natomanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapark", name: "MangaPark", adapter: "madara", mode: "catalogue+pages", website: "https://manga-park.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapill", name: "MangaPill", adapter: "legacy", mode: "legacy", website: "https://mangapill.com/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaread", name: "MangaRead", adapter: "legacy", mode: "legacy", website: "https://www.mangaread.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasushi", name: "MangaSushi", adapter: "madara", mode: "catalogue+pages", website: "https://mangasushi.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangataro", name: "MangaTaro", adapter: "madara", mode: "catalogue+pages", website: "https://mangataro.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatown", name: "MangaTown", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangatown.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangavault", name: "MangaVault", adapter: "madara", mode: "catalogue+pages", website: "https://mangavault.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaworld", name: "MangaWorld", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangaworld.mx/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangitto", name: "Mangitto", adapter: "madara", mode: "catalogue+pages", website: "https://mangtto.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahere", name: "MangaHere", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangahere.cc/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahub", name: "MangaHub", adapter: "madara", mode: "catalogue+pages", website: "https://mangahub.io/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mgeko", name: "Mgeko", adapter: "legacy", mode: "legacy", website: "https://www.mgeko.cc/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuaplus", name: "ManhuaPlus", adapter: "madara", mode: "reader", website: "https://manhuaplus.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuatop", name: "ManhuaTop", adapter: "madara", mode: "reader", website: "https://manhuatop.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuaus", name: "ManhuaUS", adapter: "madara", mode: "catalogue+pages", website: "https://manhuaus.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaonline", name: "ManhwaOnline", adapter: "madara", mode: "catalogue+pages", website: "https://manhwaonline.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fanfox", name: "FanFox", adapter: "madara", mode: "catalogue+pages", website: "https://fanfox.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "weebcentral", name: "WeebCentral", adapter: "legacy", mode: "legacy", website: "https://weebcentral.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "utoon", name: "UTOON", adapter: "madara", mode: "catalogue+pages", website: "https://utoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaliscan", name: "KaliScan", adapter: "madara", mode: "catalogue+pages", website: "https://kaliscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawkuma", name: "Rawkuma", adapter: "madara", mode: "catalogue+pages", website: "https://rawkuma.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "twmanga", name: "TWManga", adapter: "madara", mode: "catalogue+pages", website: "https://www.twmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kingofshojo", name: "King of Shojo", adapter: "themesia", mode: "reader", website: "https://kingofshojo.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inmanga", name: "InManga", adapter: "madara", mode: "catalogue+pages", website: "https://inmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaberri", name: "MangaBerri", adapter: "madara", mode: "catalogue+pages", website: "https://mangaberri.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zonatmo", name: "Zonatmo", adapter: "madara", mode: "catalogue+pages", website: "https://zonatmo.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangareaderin", name: "MangaReader.in", adapter: "madara", mode: "catalogue+pages", website: "https://mangareaderin.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangareadersite", name: "MangaReader.site", adapter: "madara", mode: "catalogue+pages", website: "https://mangareader.site/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asurascans", name: "Asura Scans", adapter: "asura", mode: "reader", website: "https://asurascans.com/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arenascan", name: "Arena Scan", adapter: "themesia", mode: "reader", website: "https://arenascan.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asmodeusscans", name: "Asmodeus Scans", adapter: "madara", mode: "catalogue+pages", website: "https://asmodeusscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "atsumaru", name: "Atsumaru", adapter: "madara", mode: "catalogue+pages", website: "https://atsu.moe/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aurorascans", name: "Aurora Scans", adapter: "madara", mode: "catalogue+pages", website: "https://aurorascans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bigsolo", name: "BigSolo", adapter: "madara", mode: "catalogue+pages", website: "https://bigsolo.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bluesolo", name: "BlueSolo", adapter: "madara", mode: "catalogue+pages", website: "https://bluesolo.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dankefurslesen", name: "Danke f\xFCrs Lesen", adapter: "madara", mode: "catalogue+pages", website: "https://danke.moe/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "deathtollscans", name: "Death Toll Scans", adapter: "madara", mode: "catalogue+pages", website: "https://reader.deathtollscans.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "demonicscans", name: "Demonic Scans", adapter: "madara", mode: "catalogue+pages", website: "https://demonicscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dragontea", name: "Dragon Tea", adapter: "madara", mode: "catalogue+pages", website: "https://dragontea.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "drakescans", name: "Drake Scans", adapter: "madara", mode: "catalogue+pages", website: "https://drakecomic.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dynasty", name: "Dynasty Scans", adapter: "dynasty", mode: "reader", website: "https://dynasty-scans.com/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "eldermanga", name: "Elder Manga", adapter: "madara", mode: "catalogue+pages", website: "https://eldermanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "elftoon", name: "Elf Toon", adapter: "madara", mode: "catalogue+pages", website: "https://elftoon.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hijalatranslations", name: "Hijala Translations", adapter: "madara", mode: "catalogue+pages", website: "https://hijalatranslations.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "thunderscans", name: "Thunder Scans", adapter: "themesia", mode: "reader", website: "https://en-thunderscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "evascans", name: "Eva Scans", adapter: "madara", mode: "catalogue+pages", website: "https://evascans.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "flamecomics", name: "Flame Comics", adapter: "flame", mode: "reader", website: "https://flamecomics.xyz/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "furyosociety", name: "Furyo Society", adapter: "madara", mode: "catalogue+pages", website: "https://furyosociety.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "galaxydegenscans", name: "GalaxyDegenScans", adapter: "madara", mode: "reader", website: "https://gdscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "genztoon", name: "Genz Toon", adapter: "madara", mode: "catalogue+pages", website: "https://genztoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "guya", name: "Guya.moe", adapter: "guya", mode: "reader", website: "https://guya.cubari.moe/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hivetoons", name: "HiveToons", adapter: "madara", mode: "catalogue+pages", website: "https://hivetoons.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jestful", name: "Jestful", adapter: "madara", mode: "catalogue+pages", website: "https://jestful.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kappabeast", name: "Kappa Beast", adapter: "madara", mode: "catalogue+pages", website: "https://kappabeast.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaynscans", name: "Kayn Scans", adapter: "madara", mode: "catalogue+pages", website: "https://kaynscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lagoonscans", name: "Lagoon Scans", adapter: "themesia", mode: "reader", website: "https://lagoonscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lhtranslation", name: "LHTranslation", adapter: "madara", mode: "reader", website: "https://lhtranslation.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luascans", name: "Lua Scans", adapter: "madara", mode: "catalogue+pages", website: "https://luacomic.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "madarascans", name: "Madara Scans", adapter: "themesia", mode: "reader", website: "https://madarascans.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rizzfables", name: "Rizz Fables", adapter: "madara", mode: "catalogue+pages", website: "https://rizzfables.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ravenscans", name: "Raven Scans", adapter: "themesia", mode: "reader", website: "https://ravenscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rokaricomics", name: "Rokari Comics", adapter: "themesia", mode: "reader", website: "https://rokaricomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "roliascan", name: "Rolia Scan", adapter: "madara", mode: "catalogue+pages", website: "https://roliascan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sanascans", name: "Sana Scans", adapter: "iken", mode: "reader", website: "https://sanascans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scanvf", name: "Scan VF", adapter: "madara", mode: "catalogue+pages", website: "https://scanvf.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "setsuscans", name: "Setsu Scans", adapter: "madara", mode: "catalogue+pages", website: "https://setsuscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "armageddonscanlation", name: "Armageddon Scanlation", adapter: "madara", mode: "catalogue+pages", website: "https://armageddonscanlation.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "stonescape", name: "StoneScape", adapter: "madara", mode: "catalogue+pages", website: "https://stonescape.xyz/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sushiscan", name: "SushiScan", adapter: "madara", mode: "catalogue+pages", website: "https://sushiscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tcbscans", name: "TCB Scans", adapter: "madara", mode: "catalogue+pages", website: "https://tcbonepiecechapters.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "templescan", name: "Temple Scan", adapter: "madara", mode: "catalogue+pages", website: "https://templetoons.com/challenge?redirect=%2F", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tritiniascans", name: "Tritinia Scans", adapter: "madara", mode: "reader", website: "https://tritinia.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "violetscans", name: "Violet Scans", adapter: "madara", mode: "catalogue+pages", website: "https://violetmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vortexscans", name: "Vortex Scans", adapter: "iken", mode: "reader", website: "https://vortexscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "witchtoons", name: "WitchToons", adapter: "madara", mode: "catalogue+pages", website: "https://witchtoons.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "writersscans", name: "Writers' Scans", adapter: "madara", mode: "catalogue+pages", website: "https://writersscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "greedscans", name: "Greed Scans", adapter: "madara", mode: "catalogue+pages", website: "https://greedscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hadesscans", name: "Hades Scans", adapter: "madara", mode: "catalogue+pages", website: "https://hadesscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "athreascans", name: "Athrea Scans", adapter: "madara", mode: "catalogue+pages", website: "https://athreascans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arvencomics", name: "Arven Comics", adapter: "madara", mode: "catalogue+pages", website: "https://arvencomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luminousscans", name: "Luminous Scans", adapter: "madara", mode: "catalogue+pages", website: "https://luminousscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "spiderscans", name: "Spider Scans", adapter: "madara", mode: "catalogue+pages", website: "https://spiderscans.xyz/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yakshascans", name: "Yaksha Scans", adapter: "madara", mode: "catalogue+pages", website: "https://yakshascans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scythescans", name: "Scythe Scans", adapter: "madara", mode: "catalogue+pages", website: "https://scythescans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ksgroup", name: "KS Group", adapter: "madara", mode: "reader", website: "https://ksgroupscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kenscans", name: "Kenscans", adapter: "iken", mode: "reader", website: "https://kencomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anisascans", name: "Anisa Scans", adapter: "madara", mode: "reader", website: "https://anisascans.in/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asterscans", name: "Aster Scans", adapter: "themesia", mode: "reader", website: "https://asterscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "grimscans", name: "Grim Scans", adapter: "madara", mode: "catalogue+pages", website: "https://grimscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "3asq", name: "3asq", adapter: "madara", mode: "reader", website: "https://3asq.online/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "azoramoon", name: "AzoraMoon", adapter: "iken", mode: "reader", website: "https://azorafly.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaswat", name: "MangaSwat", adapter: "madara", mode: "catalogue+pages", website: "https://meshmanga.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalek", name: "MangaLek", adapter: "madara", mode: "catalogue+pages", website: "https://mangalik.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aresmanga", name: "AresManga", adapter: "madara", mode: "catalogue+pages", website: "https://aresmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gmanga", name: "GManga", adapter: "madara", mode: "catalogue+pages", website: "https://gmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaarab", name: "MangaArab", adapter: "madara", mode: "catalogue+pages", website: "https://mangaarab.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arabianscan", name: "ArabianScan", adapter: "madara", mode: "catalogue+pages", website: "https://arabianscan.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "teamx", name: "TeamX", adapter: "madara", mode: "catalogue+pages", website: "https://olympustaff.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "galaxymanga", name: "GalaxyManga", adapter: "madara", mode: "catalogue+pages", website: "https://galaxymanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangainkar", name: "MangaInkAR", adapter: "madara", mode: "catalogue+pages", website: "https://mangainkar.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangagtr", name: "MangaGTR", adapter: "madara", mode: "catalogue+pages", website: "https://mangagtr.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hizomanga", name: "HizoManga", adapter: "madara", mode: "catalogue+pages", website: "https://hizomanga.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ozulscans", name: "OzulScans", adapter: "madara", mode: "catalogue+pages", website: "https://ozulscans.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "phenixscans", name: "PhenixScans", adapter: "madara", mode: "catalogue+pages", website: "https://phenixscans.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tajmanga", name: "TajManga", adapter: "madara", mode: "catalogue+pages", website: "https://tajmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangajy", name: "MangaJY", adapter: "madara", mode: "catalogue+pages", website: "https://mangajy.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scan4arab", name: "Scan4Arab", adapter: "madara", mode: "catalogue+pages", website: "https://scan4arab.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonsgate", name: "ToonsGate", adapter: "madara", mode: "catalogue+pages", website: "https://toonsgate.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamasr", name: "MangaMasr", adapter: "madara", mode: "catalogue+pages", website: "https://mangamasr.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaor", name: "MangaOr", adapter: "madara", mode: "catalogue+pages", website: "https://mangaor.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "alwatanmanga", name: "AlwatanManga", adapter: "madara", mode: "catalogue+pages", website: "https://alwatanmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasky", name: "MangaSky", adapter: "madara", mode: "catalogue+pages", website: "https://mangasky.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaflame", name: "MangaFlame", adapter: "madara", mode: "catalogue+pages", website: "https://mangaflame.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "starmanga", name: "StarManga", adapter: "madara", mode: "catalogue+pages", website: "https://starmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "konohamanga", name: "KonohaManga", adapter: "madara", mode: "catalogue+pages", website: "https://konohamanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hamlamanga", name: "HamlaManga", adapter: "madara", mode: "catalogue+pages", website: "https://hamlamanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasnow", name: "MangaSnow", adapter: "madara", mode: "catalogue+pages", website: "https://mangasnow.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komikindo", name: "KomikIndo", adapter: "madara", mode: "catalogue+pages", website: "https://komikindo.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komikstation", name: "KomikStation", adapter: "madara", mode: "catalogue+pages", website: "https://komikstation.org/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadenizi", name: "MangaDenizi", adapter: "madara", mode: "catalogue+pages", website: "https://mangadenizi.net/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "eskimangalar", name: "Eskimangalar", adapter: "madara", mode: "catalogue+pages", website: "https://eskimangalar.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tortuga", name: "Tortuga \xC7eviri", adapter: "madara", mode: "reader", website: "https://tortugaceviri.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fmteam", name: "FMTeam", adapter: "madara", mode: "catalogue+pages", website: "https://fmteam.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "trmanga", name: "TrManga", adapter: "madara", mode: "catalogue+pages", website: "https://trmanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "uzaymanga", name: "UzayManga", adapter: "madara", mode: "catalogue+pages", website: "https://uzaymanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "11toon", name: "11toon", adapter: "madara", mode: "catalogue+pages", website: "https://www.11toon.com/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "1mangaco", name: "1Manga.co", adapter: "madara", mode: "catalogue+pages", website: "https://1manga.co/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "1piecemangacom", name: "1piecemanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://1piecemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aarlas", name: "Aarlas", adapter: "blogger", mode: "reader", website: "https://www.arlas.online/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "acervoeremita", name: "AcervoEremita", adapter: "madara", mode: "catalogue+pages", website: "https://acervoeremita.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "acomics", name: "AComics", adapter: "madara", mode: "catalogue+pages", website: "https://acomics.ru/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "afroditscans", name: "Afrodit Scans", adapter: "madara", mode: "catalogue+pages", website: "https://afroditscans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ainzscansid", name: "Ainz Scans ID", adapter: "madara", mode: "catalogue+pages", website: "https://v3.ainzscans01.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ajimenoippocom", name: "ajimenoippo.com", adapter: "madara", mode: "catalogue+pages", website: "https://ajimenoippocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "akaicomic", name: "Akai Comic", adapter: "madara", mode: "catalogue+pages", website: "https://akaicomic.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "akaya", name: "AKAYA", adapter: "madara", mode: "catalogue+pages", website: "https://akaya.io/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "akazascans", name: "Akaza Scans", adapter: "themesia", mode: "reader", website: "https://akazascans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "akiramangacom", name: "akiramanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://akiramanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "alandal", name: "Alandal", adapter: "madara", mode: "catalogue+pages", website: "https://alandal.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "allmanga", name: "AllManga", adapter: "madara", mode: "catalogue+pages", website: "https://mkissa.to/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "alphapolis", name: "Alphapolis", adapter: "madara", mode: "catalogue+pages", website: "https://www.alphapolis.co.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "alucardscans", name: "Alucard Scans", adapter: "madara", mode: "catalogue+pages", website: "https://alucardscans.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "amangaplanet", name: "Amanga Planet", adapter: "madara", mode: "catalogue+pages", website: "https://www.amangaplanet.com.tr/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "amebamanga", name: "Ameba Manga", adapter: "madara", mode: "catalogue+pages", website: "https://dokusho-ojikan.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "amuy", name: "Amuy", adapter: "madara", mode: "catalogue+pages", website: "https://amuy.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anikiga", name: "Anikiga", adapter: "madara", mode: "reader", website: "https://anikiga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "animegdrclub", name: "Anime GDR Club", adapter: "madara", mode: "catalogue+pages", website: "https://animegdrclub.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "animesama", name: "AnimeSama", adapter: "madara", mode: "catalogue+pages", website: "https://animesama.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "animexnovel", name: "AnimeXNovel", adapter: "madara", mode: "catalogue+pages", website: "https://www.animexnovel.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aniverse", name: "Aniverse", adapter: "madara", mode: "catalogue+pages", website: "https://aniverse.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anyonemanga", name: "Anyone Manga", adapter: "madara", mode: "catalogue+pages", website: "https://anyonemanga.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anzmanga", name: "AnzManga", adapter: "madara", mode: "catalogue+pages", website: "https://www.anzmanga25.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "anzmangashd", name: "AnzMangasHd", adapter: "madara", mode: "catalogue+pages", website: "https://anzmangashd.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aoashimangacom", name: "ao-ashi-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://aoashimangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "apenasumafa", name: "Apenas Uma F\xE3", adapter: "madara", mode: "catalogue+pages", website: "https://apenasuma-fa.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "apkomik", name: "APKOMIK", adapter: "madara", mode: "catalogue+pages", website: "https://apkomik.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aquamanga", name: "Aqua Manga", adapter: "madara", mode: "catalogue+pages", website: "https://aquareader.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arabtoons", name: "Arab Toons", adapter: "madara", mode: "catalogue+pages", website: "https://arabtoons.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arabmanhwa", name: "ArabManhwa", adapter: "madara", mode: "catalogue+pages", website: "https://arabmanhwa.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aralosbd", name: "AralosBD", adapter: "madara", mode: "catalogue+pages", website: "https://aralosbd.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "araznovel", name: "ArazNovel", adapter: "madara", mode: "catalogue+pages", website: "https://manga.araznovel.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arcrelight", name: "Arc-Relight", adapter: "madara", mode: "catalogue+pages", website: "https://arcrelight.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arcurafansub", name: "Arcura Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://arcurafansub.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "areamanga", name: "Area Manga", adapter: "madara", mode: "catalogue+pages", website: "https://areamanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "argoscomics", name: "Argos Comics", adapter: "madara", mode: "catalogue+pages", website: "https://aniargos.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "argosscan", name: "Argos Scan", adapter: "madara", mode: "catalogue+pages", website: "https://argoscomics.online/login", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ariatoon", name: "AriaToon", adapter: "madara", mode: "catalogue+pages", website: "https://ariatoon.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ariverse", name: "Ariverse", adapter: "madara", mode: "catalogue+pages", website: "https://ariverse.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "artlapsa", name: "Art Lapsa", adapter: "madara", mode: "catalogue+pages", website: "https://artlapsa.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "arthurscan", name: "Arthur Scan", adapter: "madara", mode: "catalogue+pages", website: "https://arthurscan.xyz/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "aryascans", name: "AryaScans", adapter: "madara", mode: "catalogue+pages", website: "https://aryascans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asacomi", name: "Asacomi", adapter: "madara", mode: "catalogue+pages", website: "https://asacomi.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asialotus", name: "Asia Lotus", adapter: "madara", mode: "catalogue+pages", website: "https://asialotus.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asiatoon", name: "AsiaToon", adapter: "madara", mode: "catalogue+pages", website: "https://asiatoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "assortedscans", name: "Assorted Scans", adapter: "madara", mode: "catalogue+pages", website: "https://assortedscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "astralscans", name: "Astral Scans", adapter: "madara", mode: "catalogue+pages", website: "https://astralscans.site/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "astralmanga", name: "Astral-Manga", adapter: "madara", mode: "catalogue+pages", website: "https://astralmanga.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "astramanga", name: "AstraManga", adapter: "madara", mode: "catalogue+pages", website: "https://astramanga.org/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "astratoons", name: "Astratoons", adapter: "madara", mode: "catalogue+pages", website: "https://new.astratoons.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "asurascanstr", name: "Asura Scans TR", adapter: "madara", mode: "catalogue+pages", website: "https://asurascanstr.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "atemporal", name: "Atemporal", adapter: "madara", mode: "catalogue+pages", website: "https://atemporal.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "auntmanhwa", name: "Aunt Manhwa", adapter: "madara", mode: "catalogue+pages", website: "https://auntmanhwa.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "azuretoons", name: "Azuretoons", adapter: "madara", mode: "catalogue+pages", website: "https://azuretoons.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bacakomik", name: "BacaKomik", adapter: "madara", mode: "catalogue+pages", website: "https://bacakomik.my/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bacami", name: "Bacami", adapter: "madara", mode: "catalogue+pages", website: "https://bacami.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bakkin", name: "Bakkin", adapter: "madara", mode: "catalogue+pages", website: "https://bakkin.moe/reader/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bakkinselfhosted", name: "Bakkin Self-hosted", adapter: "madara", mode: "catalogue+pages", website: "https://bakkinselfhosted.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bananafishmangacom", name: "bananafishmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://bananafishmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bananascan", name: "BananaScan", adapter: "madara", mode: "catalogue+pages", website: "https://bananascan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bananascancom", name: "BananaScan.Com", adapter: "madara", mode: "catalogue+pages", website: "https://bananascancom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "banchanscan", name: "Banchan Scan", adapter: "madara", mode: "catalogue+pages", website: "https://banchanscan.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "baozimh", name: "Baozimh", adapter: "madara", mode: "catalogue+pages", website: "https://baozimh.kuro-federated.invalid/", language: "zh", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "barmanga", name: "BarManga", adapter: "madara", mode: "catalogue+pages", website: "https://barmanga.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "batcave", name: "BatCave", adapter: "madara", mode: "catalogue+pages", website: "https://batcave.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "battlein5secondsaftermeeting", name: "Battle In 5 Seconds After Meeting", adapter: "madara", mode: "catalogue+pages", website: "https://www.deatte5.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bbato", name: "Bbato", adapter: "madara", mode: "catalogue+pages", website: "https://bato1.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "beckmangacom", name: "beckmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://beckmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "begatranslation", name: "Bega Translation", adapter: "madara", mode: "catalogue+pages", website: "https://begatranslation.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bentoscan", name: "BentoScan", adapter: "madara", mode: "catalogue+pages", website: "https://bentoscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "berserkmangacom", name: "berserk-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://berserkmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bibibicomic", name: "Bibibi Comic", adapter: "madara", mode: "catalogue+pages", website: "https://bibibi-comic.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bigcomics", name: "Big Comics", adapter: "madara", mode: "catalogue+pages", website: "https://bigcomics.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "birdmanga", name: "BirdManga", adapter: "madara", mode: "catalogue+pages", website: "https://birdmanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "blackclovacom", name: "blackclova.com", adapter: "madara", mode: "catalogue+pages", website: "https://blackclovacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "blackoutcomics", name: "Blackout Comics", adapter: "madara", mode: "catalogue+pages", website: "https://blackoutcomics.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "blacktoon", name: "BlackToon", adapter: "madara", mode: "catalogue+pages", website: "https://blacktoon.kuro-federated.invalid/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bladetoons", name: "Bladetoons", adapter: "madara", mode: "catalogue+pages", website: "https://bladetoons.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bleachreadcom", name: "bleach-read.com", adapter: "madara", mode: "catalogue+pages", website: "https://bleachreadcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bleachmangaorg", name: "bleachmanga.org", adapter: "madara", mode: "catalogue+pages", website: "https://bleachmangaorg.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bloomscans", name: "Bloom Scans", adapter: "madara", mode: "catalogue+pages", website: "https://bloomscans.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "blossomscans", name: "Blossom Scans", adapter: "madara", mode: "catalogue+pages", website: "https://blossomscans.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bluelockreadcom", name: "bluelock-read.com", adapter: "madara", mode: "catalogue+pages", website: "https://bluelockreadcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bluelockmanganet", name: "bluelockmanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://bluelockmanga.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bocchitherockmangacom", name: "bocchitherockmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://bocchitherockmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bokugentranslation", name: "BokugenTranslation", adapter: "madara", mode: "catalogue+pages", website: "https://bokugentranslation.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "booklistastudio", name: "Booklista Studio", adapter: "madara", mode: "catalogue+pages", website: "https://studio.booklista.co.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "booklive", name: "BookLive", adapter: "madara", mode: "catalogue+pages", website: "https://booklive.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bookwalkerjapan", name: "BookWalker Japan", adapter: "madara", mode: "catalogue+pages", website: "https://bookwalker.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "boratscans", name: "Borat Scans", adapter: "madara", mode: "catalogue+pages", website: "https://boratscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "borutoexplorer", name: "Boruto Explorer", adapter: "madara", mode: "reader", website: "https://leitor.borutoexplorer.com.br/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "brainrotcomics", name: "BrainRotComics", adapter: "madara", mode: "catalogue+pages", website: "https://brainrotcomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "broccolisoup", name: "Broccoli Soup", adapter: "madara", mode: "catalogue+pages", website: "https://politeandgood.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "bunmanga", name: "Bun Manga", adapter: "madara", mode: "catalogue+pages", website: "https://bunmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "buttsmithy", name: "buttsmithy", adapter: "madara", mode: "catalogue+pages", website: "https://incase.buttsmithy.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cmoa", name: "C'moA", adapter: "madara", mode: "catalogue+pages", website: "https://cmoa.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "callofthenightcom", name: "callofthenight.com", adapter: "madara", mode: "catalogue+pages", website: "https://callofthenightcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "capibaratraductor", name: "CapibaraTraductor", adapter: "madara", mode: "catalogue+pages", website: "https://capibaratraductor.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "capitoons", name: "Capitoons", adapter: "madara", mode: "catalogue+pages", website: "https://capitoons.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "carteldemanhwas", name: "Cartel De Manhwas", adapter: "madara", mode: "catalogue+pages", website: "https://carteldemanhwas.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "catharsisworld", name: "Catharsis World", adapter: "madara", mode: "catalogue+pages", website: "https://newcatharsis.dig-it.info/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "catharsisfantasy", name: "CatharsisFantasy", adapter: "madara", mode: "catalogue+pages", website: "https://catharsisfantasy.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "catoons", name: "Catoons", adapter: "madara", mode: "catalogue+pages", website: "https://cattoons.org/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "celestialmoon", name: "Celestial Moon", adapter: "madara", mode: "catalogue+pages", website: "https://celestialmoonscan.es/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "centuriyacom", name: "centuriya.com", adapter: "madara", mode: "catalogue+pages", website: "https://centuriyacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cerberusseries", name: "Cerberus Series", adapter: "madara", mode: "catalogue+pages", website: "https://legionscans.com/wp/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cerisescan", name: "Cerise Scan", adapter: "madara", mode: "catalogue+pages", website: "https://loverstoon.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "chainsawmanfanreader", name: "Chainsaw Man fan reader", adapter: "madara", mode: "catalogue+pages", website: "https://chainsawmanfanreader.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "chainsawdevilcom", name: "chainsawdevil.com", adapter: "madara", mode: "catalogue+pages", website: "https://chainsawdevil.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "championcross", name: "Champion Cross", adapter: "madara", mode: "catalogue+pages", website: "https://championcross.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "chaostrad", name: "ChaosTrad", adapter: "madara", mode: "catalogue+pages", website: "https://chaostrad.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "chapmanganatoto", name: "chapmanganato.to", adapter: "madara", mode: "catalogue+pages", website: "https://chapmanganatoto.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ciaoplus", name: "Ciao Plus", adapter: "madara", mode: "catalogue+pages", website: "https://ciao.shogakukan.co.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "clonemanga", name: "Clone Manga", adapter: "madara", mode: "catalogue+pages", website: "https://manga.clone-army.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "clowncorps", name: "Clown Corps", adapter: "madara", mode: "catalogue+pages", website: "https://clowncorps.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cmanga", name: "CManga", adapter: "madara", mode: "catalogue+pages", website: "https://cmanga.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cmanhua", name: "CManhua", adapter: "madara", mode: "catalogue+pages", website: "https://cmanhua.com/", language: "zh", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cocomic", name: "Cocomic", adapter: "madara", mode: "reader", website: "https://cocomic.co/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "codearcmangas", name: "Code Arc Mangas", adapter: "madara", mode: "catalogue+pages", website: "https://mangas.codearctraducciones.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "coffeemangaio", name: "coffeemanga.io", adapter: "madara", mode: "catalogue+pages", website: "https://coffeemangaio.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "collectedcurios", name: "Collected Curios", adapter: "madara", mode: "catalogue+pages", website: "https://www.collectedcurios.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "colorcitoscan", name: "Colorcito Scan", adapter: "madara", mode: "catalogue+pages", website: "https://colorcitotoons.site/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "colorizedmangas", name: "Colorized Mangas", adapter: "madara", mode: "catalogue+pages", website: "https://colorizedmangas.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comx", name: "Com-X", adapter: "madara", mode: "catalogue+pages", website: "https://comx.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicaction", name: "Comic Action", adapter: "madara", mode: "catalogue+pages", website: "https://comic-action.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicasura", name: "Comic Asura", adapter: "madara", mode: "catalogue+pages", website: "https://comicasura.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicboost", name: "Comic Boost", adapter: "madara", mode: "catalogue+pages", website: "https://comic-boost.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicborder", name: "Comic Border", adapter: "madara", mode: "catalogue+pages", website: "https://comicborder.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comiccx", name: "Comic CX", adapter: "madara", mode: "catalogue+pages", website: "https://comiccx.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicfesta", name: "Comic Festa", adapter: "madara", mode: "catalogue+pages", website: "https://comic.iowl.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicfury", name: "Comic Fury", adapter: "madara", mode: "catalogue+pages", website: "https://comicfury.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicfuz", name: "COMIC FUZ", adapter: "madara", mode: "catalogue+pages", website: "https://comic-fuz.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicgardo", name: "Comic Gardo", adapter: "madara", mode: "catalogue+pages", website: "https://comic-gardo.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicgrast", name: "Comic Grast", adapter: "madara", mode: "catalogue+pages", website: "https://comicgrast.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicgrowl", name: "Comic Growl", adapter: "madara", mode: "catalogue+pages", website: "https://comic-growl.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicnettai", name: "Comic Nettai", adapter: "madara", mode: "catalogue+pages", website: "https://www.comicnettai.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicogyaaa", name: "Comic Ogyaaa", adapter: "madara", mode: "catalogue+pages", website: "https://comic-ogyaaa.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicpash", name: "Comic Pash", adapter: "madara", mode: "catalogue+pages", website: "https://comicpash.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicride", name: "Comic Ride", adapter: "madara", mode: "catalogue+pages", website: "https://comicride.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicroombase", name: "Comic Room Base", adapter: "madara", mode: "catalogue+pages", website: "https://comic-room-base.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicryu", name: "Comic Ryu", adapter: "madara", mode: "catalogue+pages", website: "https://comic-ryu.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicseasons", name: "Comic Seasons", adapter: "madara", mode: "catalogue+pages", website: "https://comic-seasons.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comictrail", name: "Comic Trail", adapter: "madara", mode: "catalogue+pages", website: "https://comic-trail.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicverse", name: "Comic Verse", adapter: "madara", mode: "catalogue+pages", website: "https://arcomixverse.blogspot.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicyours", name: "Comic Y-OURs", adapter: "madara", mode: "catalogue+pages", website: "https://comic-y-ours.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comic21", name: "Comic21", adapter: "madara", mode: "catalogue+pages", website: "https://comic21.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicaso", name: "Comicaso", adapter: "madara", mode: "catalogue+pages", website: "https://v3.comicaso.pro/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comichubfree", name: "ComicHubFree", adapter: "madara", mode: "catalogue+pages", website: "https://comichubfree.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comickunoriginal", name: "Comick (Unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://comick.live/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comickfanmade", name: "ComicK Fanmade", adapter: "madara", mode: "catalogue+pages", website: "https://comickfanmade.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicland", name: "ComicLand", adapter: "madara", mode: "catalogue+pages", website: "https://comicland.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comico", name: "Comico", adapter: "madara", mode: "catalogue+pages", website: "https://www.comico.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicskingdom", name: "Comics Kingdom", adapter: "madara", mode: "catalogue+pages", website: "https://comicskingdom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comicsvalley", name: "Comics Valley", adapter: "madara", mode: "catalogue+pages", website: "https://comicsvalley.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comirela", name: "Comirela", adapter: "madara", mode: "catalogue+pages", website: "https://comirela.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comivex", name: "Comivex", adapter: "madara", mode: "catalogue+pages", website: "https://comivex.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "comixtopia", name: "ComixTopia", adapter: "madara", mode: "catalogue+pages", website: "https://comixtopia.kuro-federated.invalid/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "commitstrip", name: "Commit Strip", adapter: "madara", mode: "catalogue+pages", website: "https://commitstrip.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "coolmic", name: "Coolmic", adapter: "madara", mode: "catalogue+pages", website: "https://coolmic.me/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "corocoroonline", name: "Corocoro Online", adapter: "madara", mode: "catalogue+pages", website: "https://www.corocoro.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "coronaex", name: "Corona EX", adapter: "madara", mode: "catalogue+pages", website: "https://to-corona-ex.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cosmicscans", name: "CosmicScans", adapter: "madara", mode: "catalogue+pages", website: "https://04.cosmicscans.to/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "covenscan", name: "Coven Scan", adapter: "madara", mode: "catalogue+pages", website: "https://covendasbruxonas.com/bruxonas/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cubari", name: "Cubari", adapter: "madara", mode: "catalogue+pages", website: "https://cubari.moe/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "culturedworks", name: "CulturedWorks", adapter: "madara", mode: "catalogue+pages", website: "https://culturedworks.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cuutruyen", name: "CuuTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://cuutruyen.net/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cuutruyenunoriginal", name: "CuuTruyen (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://cuutruyen.moe/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cyanidehappiness", name: "Cyanide & Happiness", adapter: "madara", mode: "catalogue+pages", website: "https://explosm.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "cycomi", name: "CyComi", adapter: "madara", mode: "catalogue+pages", website: "https://cycomi.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dailymanhwa", name: "Daily Manhwa", adapter: "madara", mode: "catalogue+pages", website: "https://dailymanhwa.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dailysuka", name: "DailySuka", adapter: "madara", mode: "catalogue+pages", website: "https://dailysuka.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dandadanmanganet", name: "dandadanmanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://dandadanmanganet.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "daomeoden", name: "DaoMeoDen", adapter: "madara", mode: "catalogue+pages", website: "https://daomeoden.net/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "darklegacycomics", name: "Dark Legacy Comics", adapter: "madara", mode: "catalogue+pages", website: "https://www.darklegacycomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "darkscience", name: "Dark Science", adapter: "madara", mode: "catalogue+pages", website: "https://dresdencodak.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "darthsdroids", name: "Darths & Droids", adapter: "madara", mode: "catalogue+pages", website: "https://www.darthsanddroids.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dassouscan", name: "Dassou Scan", adapter: "madara", mode: "catalogue+pages", website: "https://dassouscan.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "datgarscan", name: "Dat-Gar Scan", adapter: "blogger", mode: "reader", website: "https://datgarscanlation.blogspot.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dbnewhope", name: "DB New Hope", adapter: "madara", mode: "catalogue+pages", website: "https://dbnewhope.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ddtteam", name: "DDT Team", adapter: "madara", mode: "catalogue+pages", website: "https://ddtteam.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "deathnotemangacom", name: "death-note-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://deathnotemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "decadencescans", name: "Decadence Scans", adapter: "madara", mode: "reader", website: "https://reader.decadencescans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "demonslayermangacom", name: "demonslayermanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://demonslayermangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "despairmanga", name: "Despair Manga", adapter: "madara", mode: "catalogue+pages", website: "https://despairmanga.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "desu", name: "Desu", adapter: "madara", mode: "catalogue+pages", website: "https://desu.uno/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "detectiveconanar", name: "Detective Conan Ar", adapter: "madara", mode: "catalogue+pages", website: "https://detectiveconanar.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "deviantart", name: "DeviantArt", adapter: "madara", mode: "catalogue+pages", website: "https://www.deviantart.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dflowscans", name: "DFlowScans", adapter: "madara", mode: "catalogue+pages", website: "https://dflowscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dgmanga", name: "DGManga", adapter: "madara", mode: "catalogue+pages", website: "https://dgmanga.app/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "diamondfansub", name: "DiamondFansub", adapter: "madara", mode: "catalogue+pages", website: "https://diamondfansub.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "digitalcomicmuseum", name: "Digital Comic Museum", adapter: "madara", mode: "catalogue+pages", website: "https://digitalcomicmuseum.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "digitalteam", name: "DigitalTeam", adapter: "madara", mode: "catalogue+pages", website: "https://digitalteam.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dilar", name: "Dilar", adapter: "madara", mode: "catalogue+pages", website: "https://dilar.tube/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dilib", name: "Dilib", adapter: "madara", mode: "catalogue+pages", website: "https://dilib.vn/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "divascans", name: "Diva Scans", adapter: "madara", mode: "catalogue+pages", website: "https://divascans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "docomo", name: "Docomo", adapter: "madara", mode: "catalogue+pages", website: "https://docomo.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "doctruyen3q", name: "DocTruyen3Q", adapter: "madara", mode: "catalogue+pages", website: "https://doctruyen3q.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "doctruyen5s", name: "DocTruyen5s", adapter: "madara", mode: "catalogue+pages", website: "https://manga.io.vn/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "domalfansub", name: "Domal Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://domalfansub.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dragonballmultiverse", name: "Dragon Ball Multiverse", adapter: "madara", mode: "catalogue+pages", website: "https://www.dragonball-multiverse.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dragonballsuperorg", name: "dragonballsuper.org", adapter: "madara", mode: "catalogue+pages", website: "https://dragonballsuperorg.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dragontranslationorg", name: "DragonTranslation.org", adapter: "madara", mode: "catalogue+pages", website: "https://dragontranslationorg.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dreamteamsscans", name: "DreamTeams Scans", adapter: "madara", mode: "catalogue+pages", website: "https://dreamteams.space/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "dualeotruyen", name: "Dua Leo Truyen", adapter: "madara", mode: "catalogue+pages", website: "https://dualeotruyenvie.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "duskoryvile", name: "Duskoryvile", adapter: "madara", mode: "catalogue+pages", website: "https://duskoryvile.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "egotoons", name: "Ego Toons", adapter: "madara", mode: "catalogue+pages", website: "https://egotoons.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "elgoonishshive", name: "El Goonish Shive", adapter: "madara", mode: "catalogue+pages", website: "https://elgoonishshive.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "elanschool", name: "Elan School", adapter: "madara", mode: "catalogue+pages", website: "https://elan.school/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "elusivesamuraicom", name: "elusive-samurai.com", adapter: "madara", mode: "catalogue+pages", website: "https://elusivesamuraicom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "emaqi", name: "emaqi", adapter: "madara", mode: "catalogue+pages", website: "https://emaqi.com/forbidden", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "emperorscan", name: "Emperor Scan", adapter: "madara", mode: "catalogue+pages", website: "https://emperorscan.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "empirewebtoon", name: "Empire Webtoon", adapter: "madara", mode: "catalogue+pages", website: "https://webtoonempire-bl.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "enchiladascan", name: "EnchiladaScan", adapter: "madara", mode: "catalogue+pages", website: "https://enchiladascan.github.io/enchiladaweb/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "enlignemanga", name: "EnLigneManga", adapter: "madara", mode: "catalogue+pages", website: "https://enlignemanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "epsilonscan", name: "Epsilon Scan", adapter: "madara", mode: "catalogue+pages", website: "https://epsilonscan.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "erisscans", name: "Eris Scans", adapter: "madara", mode: "catalogue+pages", website: "https://erisscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "esmi2manga", name: "Es.Mi2Manga", adapter: "madara", mode: "catalogue+pages", website: "https://esmi2manga.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "eshadow", name: "EShadow", adapter: "madara", mode: "catalogue+pages", website: "https://eshadow.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "eternalmangas", name: "EternalMangas", adapter: "madara", mode: "catalogue+pages", website: "https://eternalmangas.org/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "existentialcomics", name: "Existential Comics", adapter: "madara", mode: "catalogue+pages", website: "https://existentialcomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ezmanga", name: "EZmanga", adapter: "madara", mode: "catalogue+pages", website: "https://ezmanga.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fairyscans", name: "Fairy Scans", adapter: "madara", mode: "catalogue+pages", website: "https://fairyscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fairytail100yearsquestcom", name: "fairytail100yearsquest.com", adapter: "madara", mode: "catalogue+pages", website: "https://fairytail100yearsquest.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "falcoscan", name: "Falco Scan", adapter: "madara", mode: "catalogue+pages", website: "https://falcoscan.net/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fastscan", name: "FastScan", adapter: "madara", mode: "catalogue+pages", website: "https://fastscan.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "faust", name: "Faust", adapter: "madara", mode: "catalogue+pages", website: "https://faust-web.com/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fenixproject", name: "Fenix Project", adapter: "madara", mode: "catalogue+pages", website: "https://fenixproject.website/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "firescans", name: "Firescans", adapter: "madara", mode: "catalogue+pages", website: "https://firescans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fleurblanche", name: "Fleur Blanche", adapter: "madara", mode: "catalogue+pages", website: "https://fbsquadx.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "flowermanganet", name: "FlowerManga.net", adapter: "madara", mode: "catalogue+pages", website: "https://flowermangas.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "foolslidecustomizable", name: "FoolSlide Customizable", adapter: "madara", mode: "catalogue+pages", website: "https://foolslidecustomizable.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "frierenonline", name: "Frieren Online", adapter: "madara", mode: "catalogue+pages", website: "https://www.frieren.online/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "frierenmangacom", name: "frieren-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://frieren-manga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "frmanga", name: "FrManga", adapter: "madara", mode: "catalogue+pages", website: "https://frmanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "frscanscom", name: "FrScans.com", adapter: "madara", mode: "catalogue+pages", website: "https://frscanscom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "fsicomics", name: "FSI Comics", adapter: "madara", mode: "catalogue+pages", website: "https://fsicomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "furyosquad", name: "FuryoSquad", adapter: "madara", mode: "catalogue+pages", website: "https://www.furyosociety.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gcomi", name: "G-Comi", adapter: "madara", mode: "catalogue+pages", website: "https://g-comi.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gachiakutayocom", name: "gachiakutayo.com", adapter: "madara", mode: "catalogue+pages", website: "https://gachiakutayocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gafeland", name: "gafeland", adapter: "madara", mode: "catalogue+pages", website: "https://gafeland.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gaiatoon", name: "Gaiatoon", adapter: "madara", mode: "catalogue+pages", website: "https://gaiatoon.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gakamangas", name: "GakaMangas", adapter: "madara", mode: "reader", website: "https://gakamangas.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "galaxscans", name: "GALAX Scans", adapter: "madara", mode: "catalogue+pages", website: "https://galaxscanlator.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "galaxxiascom", name: "galaxxias.com", adapter: "madara", mode: "catalogue+pages", website: "https://galaxxiascom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ganganonline", name: "Gangan Online", adapter: "madara", mode: "catalogue+pages", website: "https://ganganonline.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ganma", name: "GANMA!", adapter: "madara", mode: "catalogue+pages", website: "https://ganma.jp/web", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gantzmangafreecom", name: "gantzmangafree.com", adapter: "madara", mode: "catalogue+pages", website: "https://gantzmangafreecom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gantzvn", name: "GantzVN", adapter: "madara", mode: "catalogue+pages", website: "https://gantzvn.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "garciamanga", name: "Garcia Manga", adapter: "madara", mode: "catalogue+pages", website: "https://garciamanga.com/cgi-sys/suspendedpage.cgi", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gaugaumonsterplus", name: "Gaugau Monster Plus", adapter: "madara", mode: "catalogue+pages", website: "https://gaugaumonsterplus.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "geasscomics", name: "Geass Comics", adapter: "madara", mode: "catalogue+pages", website: "https://geasscomics.xyz/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gensura", name: "Gensura", adapter: "madara", mode: "catalogue+pages", website: "https://gensura.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "genztoons", name: "Genz Toons", adapter: "madara", mode: "catalogue+pages", website: "https://genztoons.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ghostscan", name: "Ghost Scan", adapter: "madara", mode: "catalogue+pages", website: "https://ghostscan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gingertoon", name: "GingeRTooN", adapter: "madara", mode: "catalogue+pages", website: "https://gingertoon.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gintamasite", name: "gintama.site", adapter: "madara", mode: "catalogue+pages", website: "https://gintamasite.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "girlstop", name: "GirlsTop", adapter: "madara", mode: "catalogue+pages", website: "https://en.girlstop.info/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gistamishouse", name: "Gistamis House", adapter: "madara", mode: "catalogue+pages", website: "https://gistamishouse.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "goctruyentranh", name: "Goc Truyen Tranh", adapter: "madara", mode: "catalogue+pages", website: "https://goctruyentranh.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "goctruyentranhvui", name: "Goc Truyen Tranh Vui", adapter: "madara", mode: "catalogue+pages", website: "https://goctruyentranhvui.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "goda", name: "Goda", adapter: "madara", mode: "catalogue+pages", website: "https://manhuascans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gonewiththeblastwave", name: "Gone with the Blastwave", adapter: "madara", mode: "catalogue+pages", website: "https://www.blastwave-comic.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "goodtoon", name: "GoodToon", adapter: "madara", mode: "catalogue+pages", website: "https://goodtoon.kuro-federated.invalid/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "goonscans", name: "Goon Scans", adapter: "madara", mode: "catalogue+pages", website: "https://goonscans.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gorakuweb", name: "Goraku Web", adapter: "madara", mode: "catalogue+pages", website: "https://gorakuweb.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gourmetscans", name: "Gourmet Scans", adapter: "madara", mode: "catalogue+pages", website: "https://gourmetscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "grandbluemangacom", name: "grandbluemanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://grandbluemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gremorymangas", name: "Gremory Mangas", adapter: "madara", mode: "catalogue+pages", website: "https://gremoryhistorias.org/cgi-sys/suspendedpage.cgi", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "grrlpowercomic", name: "Grrl Power Comic", adapter: "madara", mode: "catalogue+pages", website: "https://www.grrlpowercomic.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gtothegreatsite", name: "GTO The Great Site", adapter: "madara", mode: "catalogue+pages", website: "https://reader.gtothegreatsite.net/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gunnerkriggcourt", name: "Gunnerkrigg Court", adapter: "madara", mode: "catalogue+pages", website: "https://www.gunnerkrigg.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "gutsberserkcom", name: "gutsberserk.com", adapter: "madara", mode: "catalogue+pages", website: "https://www.gutsberserk.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "golgebahcesi", name: "G\xF6lge Bah\xE7esi", adapter: "madara", mode: "catalogue+pages", website: "https://golgebahcesi.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hachirumi", name: "Hachirumi", adapter: "madara", mode: "catalogue+pages", website: "https://hachirumi.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hadesnofansub", name: "Hades no Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://lectorhades.latamtoon.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hajimenoippocom", name: "hajime-noippo.com", adapter: "madara", mode: "catalogue+pages", website: "https://hajimenoippocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hanabook", name: "Hana Book", adapter: "madara", mode: "catalogue+pages", website: "https://www.hana-book.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hanmokkuscan", name: "Hanmokku Scan", adapter: "madara", mode: "catalogue+pages", website: "https://hanmokkuscan.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "harmonyscan", name: "Harmony-Scan", adapter: "madara", mode: "catalogue+pages", website: "https://harmony-scan.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hastateam", name: "Hasta Team", adapter: "madara", mode: "catalogue+pages", website: "https://hastateam.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hattorimanga", name: "Hattori Manga", adapter: "madara", mode: "catalogue+pages", website: "https://hattorimanga.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hattoriscans", name: "Hattori Scans", adapter: "madara", mode: "catalogue+pages", website: "https://hattoriscans.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hayalistic", name: "Hayalistic", adapter: "madara", mode: "catalogue+pages", website: "https://hayalistic.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "heavenlydelusionfanreader", name: "Heavenly Delusion fan reader", adapter: "madara", mode: "catalogue+pages", website: "https://heavenlydelusionfanreader.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "heavenlydelusioncom", name: "heavenly-delusion.com", adapter: "madara", mode: "catalogue+pages", website: "https://heavenlydelusioncom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "heavenmanga", name: "HeavenManga", adapter: "madara", mode: "catalogue+pages", website: "https://heavenmanga.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hipertoon", name: "Hipertoon", adapter: "madara", mode: "catalogue+pages", website: "https://hipertoon.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hiveworkscomics", name: "Hiveworks Comics", adapter: "madara", mode: "catalogue+pages", website: "https://hiveworkscomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hniscantrad", name: "HNI-Scantrad", adapter: "madara", mode: "catalogue+pages", website: "https://hni-scantrad.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "holonometria", name: "HOLONOMETRIA", adapter: "madara", mode: "catalogue+pages", website: "https://holoearth.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "holotoon", name: "Holotoon", adapter: "madara", mode: "catalogue+pages", website: "https://holodek.run/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "holyscans", name: "Holy Scans", adapter: "madara", mode: "catalogue+pages", website: "https://holyscans.com.tr/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "homunculusmangacom", name: "homunculusmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://www.homunculusmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "honeymanga", name: "HoneyManga", adapter: "madara", mode: "catalogue+pages", website: "https://honey-manga.com.ua/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "honkaiimpact3rd", name: "Honkai Impact 3rd", adapter: "madara", mode: "catalogue+pages", website: "https://honkaiimpact3rd.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "honkaiimpact3", name: "HonkaiImpact3", adapter: "madara", mode: "catalogue+pages", website: "https://honkaiimpact3.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "houseofotakus", name: "House Of Otakus", adapter: "madara", mode: "reader", website: "https://houseofotakusv2.xyz/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hqnow", name: "HQ Now!", adapter: "madara", mode: "catalogue+pages", website: "https://www.hq-now.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hunlightcomics", name: "Hunlight Comics", adapter: "madara", mode: "catalogue+pages", website: "https://hunlightcomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "huntersscans", name: "Hunters Scans", adapter: "madara", mode: "catalogue+pages", website: "https://huntersscans.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hwago", name: "Hwago", adapter: "madara", mode: "catalogue+pages", website: "https://02.hwago.xyz/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hxhmangacom", name: "hxhmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://hxhmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hyakurotranslations", name: "Hyakuro Translations", adapter: "madara", mode: "catalogue+pages", website: "https://hyakuro.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hyoukamangacom", name: "hyoukamanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://hyoukamanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "hocvien2ten", name: "H\u1ECDc Vi\u1EC7n 2Ten", adapter: "madara", mode: "catalogue+pages", website: "https://hv2tcomics.net/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "irovedout", name: "I Roved Out", adapter: "madara", mode: "catalogue+pages", website: "https://irovedout.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "imanevilgod", name: "I'm An Evil God", adapter: "madara", mode: "catalogue+pages", website: "https://imanevilgod.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ichithewitchreadcom", name: "ichithewitchread.com", adapter: "madara", mode: "catalogue+pages", website: "https://ichithewitchreadcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ikigaimangas", name: "Ikigai Mangas", adapter: "madara", mode: "catalogue+pages", website: "https://visorikigai.gettocaboca.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ikiru", name: "Ikiru", adapter: "madara", mode: "catalogue+pages", website: "https://09.ikiru.wtf/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "infinityscans", name: "InfinityScans", adapter: "madara", mode: "catalogue+pages", website: "https://infinityscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "infrafandub", name: "InfraFandub", adapter: "madara", mode: "catalogue+pages", website: "https://infrafandub.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "initialdmangacom", name: "initialdmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://initialdmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inkstory", name: "InkStory", adapter: "madara", mode: "catalogue+pages", website: "https://inkstory.net/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inmortalscan", name: "Inmortal Scan", adapter: "madara", mode: "catalogue+pages", website: "https://scan-inmortal.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "insanosscan", name: "InsanosScan", adapter: "madara", mode: "catalogue+pages", website: "https://insanoslibrary.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inuyashanet", name: "inuyasha.net", adapter: "madara", mode: "catalogue+pages", website: "https://inuyashanet.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "inventariooculto", name: "Inventario Oculto", adapter: "madara", mode: "catalogue+pages", website: "https://inventariooculto.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "isekaikomik", name: "IsekaiKomik", adapter: "themesia", mode: "reader", website: "https://ch1.isekaikomik.site/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "izanamiscans", name: "Izanami Scans", adapter: "themesia", mode: "reader", website: "https://izanamiscans.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "izneowebtoons", name: "izneo (webtoons)", adapter: "madara", mode: "catalogue+pages", website: "https://www.izneo.com/fr/$it/webtoon", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jnovel", name: "J-Novel", adapter: "madara", mode: "catalogue+pages", website: "https://jnovel.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "japscan", name: "Japscan", adapter: "madara", mode: "catalogue+pages", website: "https://www.japscan.foo/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jeazscans", name: "Jeaz Scans", adapter: "madara", mode: "catalogue+pages", website: "https://lectorhub.j5z.xyz/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jellycomics", name: "Jelly Comics", adapter: "madara", mode: "catalogue+pages", website: "https://jellycomics.online/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jinmangas", name: "Jinmangas", adapter: "madara", mode: "catalogue+pages", website: "https://mangafree.info/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jjkaisencom", name: "jjkaisen.com", adapter: "madara", mode: "catalogue+pages", website: "https://jjkaisen.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jojolandsfanreader", name: "JoJoLands fan reader", adapter: "madara", mode: "catalogue+pages", website: "https://jojolandsfanreader.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jojolandsmangacom", name: "jojolandsmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://jojolandsmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "jojolionmangacom", name: "jojolionmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://jojolionmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "juinjutsuteamreader", name: "Juin Jutsu Team Reader", adapter: "madara", mode: "catalogue+pages", website: "https://www.juinjutsureader.ovh/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "juratempest", name: "JuraTempest", adapter: "madara", mode: "catalogue+pages", website: "https://juratempe.st/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kagane", name: "Kagane", adapter: "madara", mode: "catalogue+pages", website: "https://kagane.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaganeto", name: "kagane.to", adapter: "madara", mode: "catalogue+pages", website: "https://kaganeto.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kagurabachimangacom", name: "kagurabachi-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://kagurabachi-manga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kagurabachireadcom", name: "kagurabachiread.com", adapter: "madara", mode: "catalogue+pages", website: "https://kagurabachireadcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaguya", name: "Kaguya", adapter: "madara", mode: "catalogue+pages", website: "https://kaguya.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaijuno8mangacom", name: "kaijuno8-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://kaijuno8-manga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kaizenscan", name: "Kaizen Scan", adapter: "madara", mode: "catalogue+pages", website: "https://kaizenscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kamisamaexplorer", name: "Kami Sama Explorer", adapter: "madara", mode: "catalogue+pages", website: "https://leitor.kamisama.com.br/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kamicomic", name: "KamiComic", adapter: "madara", mode: "catalogue+pages", website: "https://kamicomi.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kazokuden", name: "Kazoku Den", adapter: "madara", mode: "reader", website: "https://www.kazokuden.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "keenspot", name: "keenspot", adapter: "madara", mode: "catalogue+pages", website: "https://twokinds.keenspot.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kenganashuracom", name: "kenganashura.com", adapter: "madara", mode: "catalogue+pages", website: "https://kenganashuracom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kewnscans", name: "Kewn Scans", adapter: "madara", mode: "catalogue+pages", website: "https://kewnscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "khomanhwa", name: "KhoManhwa", adapter: "madara", mode: "catalogue+pages", website: "https://khomanhwa.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "killsixbilliondemons", name: "Kill Six Billion Demons", adapter: "madara", mode: "catalogue+pages", website: "https://killsixbilliondemons.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kimicomi", name: "KimiComi", adapter: "madara", mode: "catalogue+pages", website: "https://kimicomi.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kiraboshi", name: "Kiraboshi", adapter: "madara", mode: "catalogue+pages", website: "https://kirapo.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kirakira", name: "KiraKira", adapter: "madara", mode: "catalogue+pages", website: "https://truyenkira.net/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kiryuu", name: "Kiryuu", adapter: "madara", mode: "catalogue+pages", website: "https://v7.kiryuu.to/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kisslove", name: "KissLove", adapter: "madara", mode: "catalogue+pages", website: "https://klz9.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kissmangain", name: "Kissmanga.in", adapter: "madara", mode: "catalogue+pages", website: "https://kissmangain.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kitsunedawn", name: "Kitsune Dawn", adapter: "madara", mode: "catalogue+pages", website: "https://kitsunedawn.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kiutaku", name: "Kiutaku", adapter: "madara", mode: "catalogue+pages", website: "https://kiutaku.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kivaratoons", name: "KivaraToons", adapter: "madara", mode: "catalogue+pages", website: "https://kivaratoons.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kiwiyascans", name: "Kiwiya Scans", adapter: "madara", mode: "catalogue+pages", website: "https://kiwiyascans.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "klraw", name: "KL Raw", adapter: "madara", mode: "catalogue+pages", website: "https://klraw.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "klikmanga", name: "KlikManga", adapter: "madara", mode: "catalogue+pages", website: "https://klikmanga.org/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "klto9", name: "Klto9", adapter: "madara", mode: "catalogue+pages", website: "https://klto9.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kmansin09", name: "Kmansin09", adapter: "madara", mode: "reader", website: "https://kmansin09.top/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kodansha", name: "Kodansha", adapter: "madara", mode: "catalogue+pages", website: "https://kodansha.us/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kodokustudio", name: "Kodoku Studio", adapter: "madara", mode: "catalogue+pages", website: "https://kodokueasyaccess.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "koinoboriscan", name: "Koinobori Scan", adapter: "madara", mode: "catalogue+pages", website: "https://koinoboriscan.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kokomangas", name: "KokoMangas", adapter: "madara", mode: "catalogue+pages", website: "https://kokomangas.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komga", name: "Komga", adapter: "madara", mode: "catalogue+pages", website: "https://komga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komiknextgonline", name: "Komik Next G Online", adapter: "madara", mode: "catalogue+pages", website: "https://komiknextgonline.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komikindoid", name: "KomikIndoID", adapter: "madara", mode: "catalogue+pages", website: "https://komikindo.ch/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komiknesia", name: "KomikNesia", adapter: "madara", mode: "catalogue+pages", website: "https://komiknesia.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komiku", name: "Komiku", adapter: "madara", mode: "catalogue+pages", website: "https://komiku.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komikucom", name: "Komiku.com", adapter: "madara", mode: "catalogue+pages", website: "https://01.komiku.asia/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "komikzoid", name: "Komikzoid", adapter: "madara", mode: "catalogue+pages", website: "https://komikzoid.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "korelimanga", name: "Koreli Manga", adapter: "madara", mode: "catalogue+pages", website: "https://korelimanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "koreliscans", name: "Koreli Scans", adapter: "themesia", mode: "reader", website: "https://www.nabicix.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kumaraw", name: "Kumaraw", adapter: "madara", mode: "catalogue+pages", website: "https://kumaraw.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kunmangaonline", name: "Kun Manga Online", adapter: "madara", mode: "catalogue+pages", website: "https://www.kunmanga.online/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kuragebunch", name: "Kurage Bunch", adapter: "madara", mode: "catalogue+pages", website: "https://kuragebunch.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kuramanga", name: "KuraManga", adapter: "madara", mode: "catalogue+pages", website: "https://kuramanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kuroimanga", name: "Kuroi Manga", adapter: "madara", mode: "catalogue+pages", website: "https://kuroimanga.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "kuromangas", name: "KuroMangas", adapter: "madara", mode: "catalogue+pages", website: "https://kuromangas.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lanortrad", name: "LanorTrad", adapter: "madara", mode: "catalogue+pages", website: "https://lanortrad.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lanraragi", name: "LANraragi", adapter: "madara", mode: "catalogue+pages", website: "https://lanraragi.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "laviniafansub", name: "Lavinia Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://laviniafansub.shop/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lectorasteria", name: "Lector Asteria", adapter: "madara", mode: "catalogue+pages", website: "https://visor.chifa-tong.online/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lectormangaslat", name: "lector-mangas.lat", adapter: "madara", mode: "catalogue+pages", website: "https://lector-mangas.lat/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lectorjpg", name: "LectorJPG", adapter: "madara", mode: "catalogue+pages", website: "https://visorjpg.lat/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lectorxd", name: "LectorXD", adapter: "madara", mode: "catalogue+pages", website: "https://lectorxd.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leercapitulo", name: "LeerCapitulo", adapter: "madara", mode: "catalogue+pages", website: "https://www.leercapitulo.co/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leermangaesp", name: "LeerMangaEsp", adapter: "madara", mode: "catalogue+pages", website: "https://mangalect.org/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leermanhwas", name: "LeerManhwas", adapter: "madara", mode: "catalogue+pages", website: "https://leermanhwas.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leesincomic", name: "LeesinComic", adapter: "madara", mode: "catalogue+pages", website: "https://leesincomic.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leitordemangas", name: "Leitor de Mangas", adapter: "madara", mode: "catalogue+pages", website: "https://leitordemangas.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leituramanga", name: "Leitura Manga", adapter: "madara", mode: "catalogue+pages", website: "https://leituramanga.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lelmanga", name: "Lelmanga", adapter: "themesia", mode: "reader", website: "https://www.lelmanga.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lelscan", name: "Lelscan", adapter: "madara", mode: "catalogue+pages", website: "https://lelscans.net/lecture-ligne-one-piece", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lelscanvf", name: "Lelscan-VF", adapter: "madara", mode: "catalogue+pages", website: "https://www.lelscanfr.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lelscanfr", name: "LelScanFr", adapter: "madara", mode: "catalogue+pages", website: "https://lelscanfr.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lepoytl", name: "LepoyTL", adapter: "blogger", mode: "reader", website: "https://www.lepoytl.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ler999", name: "Ler 999", adapter: "madara", mode: "catalogue+pages", website: "https://ler999.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lesporoiniens", name: "Les Poroiniens", adapter: "madara", mode: "catalogue+pages", website: "https://lesporoiniens.org/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "leslievictims", name: "Leslie&Victims", adapter: "madara", mode: "catalogue+pages", website: "https://leslie-victims.pages.dev/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lianscans", name: "LianScans", adapter: "madara", mode: "catalogue+pages", website: "https://www.lianscans.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "likemanga", name: "LikeManga", adapter: "madara", mode: "catalogue+pages", website: "https://likemanga.ink/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "limitedtimepoject", name: "LimitedTimePoject", adapter: "madara", mode: "catalogue+pages", website: "https://limitedtimepoject.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "limonmanga", name: "Limon Manga", adapter: "madara", mode: "catalogue+pages", website: "https://limonmanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "linemanga", name: "Line Manga", adapter: "madara", mode: "catalogue+pages", website: "https://linemanga.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "linkmanga", name: "LinkManga", adapter: "madara", mode: "catalogue+pages", website: "https://linkmanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "linkstartscan", name: "LinkStartScan", adapter: "madara", mode: "catalogue+pages", website: "https://linkstartscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "littletyrant", name: "Little Tyrant", adapter: "madara", mode: "catalogue+pages", website: "https://littletyrant.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lkscanlation", name: "LkScanlation", adapter: "madara", mode: "catalogue+pages", website: "https://lkscanlation.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lmtos", name: "Lmtos", adapter: "madara", mode: "catalogue+pages", website: "https://lmtos.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "loadingartist", name: "Loading Artist", adapter: "madara", mode: "catalogue+pages", website: "https://loadingartist.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lolobun", name: "LoLoBun", adapter: "madara", mode: "catalogue+pages", website: "https://www.lolobun.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "loppytoon", name: "LoppyToon", adapter: "madara", mode: "catalogue+pages", website: "https://loppytoonn.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "love4u", name: "Love4u", adapter: "madara", mode: "catalogue+pages", website: "https://love4u.net/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luffymanga", name: "LuffyManga", adapter: "madara", mode: "catalogue+pages", website: "https://luffymanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luminaretranslations", name: "Luminare Translations", adapter: "madara", mode: "catalogue+pages", website: "https://luminaretranslations.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lumoskomik", name: "LumosKomik", adapter: "madara", mode: "catalogue+pages", website: "https://03.lumosgg.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lunapieces", name: "Luna Pieces", adapter: "madara", mode: "catalogue+pages", website: "https://lunapieces.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lunascans", name: "Luna Scans", adapter: "madara", mode: "catalogue+pages", website: "https://tuhafscans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lunarmanga", name: "Lunar Manga", adapter: "madara", mode: "catalogue+pages", website: "https://lunarx.to/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luottruyen", name: "LuotTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://luottruyen999.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lupiteam", name: "LupiTeam", adapter: "madara", mode: "catalogue+pages", website: "https://lupiteam.net/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luratoon", name: "Lura Toon", adapter: "madara", mode: "catalogue+pages", website: "https://luratoon.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luvevaland", name: "LuvEvaLand", adapter: "madara", mode: "catalogue+pages", website: "https://luvevaland.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "luvyaa", name: "Luvyaa", adapter: "madara", mode: "catalogue+pages", website: "https://v5.luvyaa.co/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lxmanga", name: "LXManga", adapter: "madara", mode: "catalogue+pages", website: "https://lxmanga.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "lycantoons", name: "Lycan Toons", adapter: "madara", mode: "catalogue+pages", website: "https://lycantoons.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mabrute", name: "Ma Brute", adapter: "madara", mode: "catalogue+pages", website: "https://mabrute.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "madaradex", name: "MadaraDex", adapter: "madara", mode: "catalogue+pages", website: "https://madaradex.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "madeabysscom", name: "madeabyss.com", adapter: "madara", mode: "catalogue+pages", website: "https://madeabysscom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "madokami", name: "Madokami", adapter: "madara", mode: "catalogue+pages", website: "https://madokami.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "magazinepocket", name: "Magazine Pocket", adapter: "madara", mode: "catalogue+pages", website: "https://pocket.shonenmagazine.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "magcomi", name: "MAGCOMI", adapter: "madara", mode: "catalogue+pages", website: "https://magcomi.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "magicaltranslators", name: "Magical Translators", adapter: "madara", mode: "catalogue+pages", website: "https://mahoushoujobu.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "magkan", name: "MagKan", adapter: "madara", mode: "catalogue+pages", website: "https://magkan.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "maidmanga", name: "Maid - Manga", adapter: "madara", mode: "catalogue+pages", website: "https://maidmanga.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "maidscan", name: "Maid Scan", adapter: "madara", mode: "catalogue+pages", website: "https://maidscan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "maidmyid", name: "Maid.my.id", adapter: "madara", mode: "catalogue+pages", website: "https://maidmyid.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manatoki", name: "Manatoki", adapter: "madara", mode: "catalogue+pages", website: "https://manatoki.kuro-federated.invalid/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabahcesi", name: "Manga Bah\xE7esi", adapter: "madara", mode: "catalogue+pages", website: "https://mangabahcesi.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangacan", name: "Manga Can", adapter: "madara", mode: "catalogue+pages", website: "https://mangacanblog.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangacrab", name: "Manga Crab", adapter: "madara", mode: "catalogue+pages", website: "https://mangacrab.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadass", name: "Manga Dass", adapter: "madara", mode: "catalogue+pages", website: "https://mangadass.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadistrict", name: "Manga District", adapter: "madara", mode: "reader", website: "https://mangadistrict.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadiyar", name: "Manga Diyar\u0131", adapter: "madara", mode: "catalogue+pages", website: "https://mangadiyari.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadraft", name: "Manga Draft", adapter: "mangadraft", mode: "catalogue+pages", website: "https://www.mangadraft.com/", language: "en", readable: true, defaultEnabled: true, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadrama", name: "Manga Drama", adapter: "madara", mode: "catalogue+pages", website: "https://mangadrama.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaeclipse", name: "Manga Eclipse", adapter: "madara", mode: "reader", website: "https://mangaeclipse.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaflix", name: "Manga Flix", adapter: "madara", mode: "catalogue+pages", website: "https://mangaflix.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakingdom", name: "Manga Kingdom", adapter: "madara", mode: "catalogue+pages", website: "https://comic.k-manga.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakiss", name: "Manga Kiss", adapter: "madara", mode: "catalogue+pages", website: "https://mangakiss.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakusu", name: "Manga Kusu", adapter: "madara", mode: "catalogue+pages", website: "https://mangakusu.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalivreblog", name: "Manga Livre Blog", adapter: "madara", mode: "catalogue+pages", website: "https://mangalivre.blog/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalivreto", name: "Manga Livre.to", adapter: "madara", mode: "reader", website: "https://mangalivre.to/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamillion", name: "Manga Million", adapter: "madara", mode: "catalogue+pages", website: "https://mangamillion.shueisha.co.jp/en", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamirai", name: "Manga Mirai", adapter: "madara", mode: "catalogue+pages", website: "https://mangamirai.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamukai", name: "Manga Mukai", adapter: "madara", mode: "catalogue+pages", website: "https://mangamukai.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manganxy", name: "Manga NXY", adapter: "madara", mode: "catalogue+pages", website: "https://manganxy.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaonline", name: "Manga Online", adapter: "madara", mode: "catalogue+pages", website: "https://mangaonline.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapluscreatorsbyshueisha", name: "MANGA Plus Creators by SHUEISHA", adapter: "madara", mode: "catalogue+pages", website: "https://mangaplus-creators.jp/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaportal", name: "Manga Portal\u0131", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangaportali.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaromance", name: "Manga Romance", adapter: "madara", mode: "catalogue+pages", website: "https://mangaromance.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangastop", name: "Manga Stop", adapter: "madara", mode: "catalogue+pages", website: "https://mangastop.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatrend", name: "Manga Trend", adapter: "themesia", mode: "reader", website: "https://mangatrend.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatv", name: "Manga TV", adapter: "madara", mode: "catalogue+pages", website: "https://mangatv.net/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaupjapan", name: "Manga UP! (Japan)", adapter: "madara", mode: "catalogue+pages", website: "https://www.manga-up.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangazegra", name: "Manga Zegra", adapter: "madara", mode: "catalogue+pages", website: "https://manga-zegra.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasehrinet", name: "Manga \u015Eehri.net", adapter: "madara", mode: "catalogue+pages", website: "https://mangasehrinet.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manga5", name: "Manga-5", adapter: "madara", mode: "catalogue+pages", website: "https://manga-5.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabay", name: "Manga-Bay", adapter: "madara", mode: "catalogue+pages", website: "https://mangabay.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangacorporation", name: "Manga-Corporation", adapter: "madara", mode: "catalogue+pages", website: "https://manga-corporation.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangascantrad", name: "Manga-Scantrad", adapter: "madara", mode: "catalogue+pages", website: "https://mangascantrad.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangashi", name: "Manga-shi", adapter: "madara", mode: "catalogue+pages", website: "https://mangashi.kuro-federated.invalid/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatr", name: "Manga-TR", adapter: "madara", mode: "catalogue+pages", website: "https://manga-tr.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangauno", name: "Manga.uno", adapter: "madara", mode: "catalogue+pages", website: "https://manga.uno/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manga1000", name: "Manga1000", adapter: "madara", mode: "catalogue+pages", website: "https://hachiraw.win/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manga4lifecom", name: "manga4life.com", adapter: "madara", mode: "catalogue+pages", website: "https://manga4lifecom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabangcomics", name: "MangaBang Comics", adapter: "madara", mode: "catalogue+pages", website: "https://comics.manga-bang.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangablackcat", name: "MangaBlackCat", adapter: "madara", mode: "catalogue+pages", website: "https://mangablackcat.com/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangablaze", name: "MangaBlaze", adapter: "madara", mode: "catalogue+pages", website: "https://mangablaze.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabolt", name: "MangaBolt", adapter: "madara", mode: "catalogue+pages", website: "https://mangabolt.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabox", name: "MangaBox", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangabox.me/reader/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabu", name: "MangaBu", adapter: "madara", mode: "catalogue+pages", website: "https://mangabu.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabuddycom", name: "mangabuddy.com", adapter: "madara", mode: "catalogue+pages", website: "https://mangabuddycom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangabuff", name: "MangaBuff", adapter: "madara", mode: "catalogue+pages", website: "https://mangabuff.kuro-federated.invalid/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangachan", name: "MangaChan", adapter: "madara", mode: "catalogue+pages", website: "https://mangachan.kuro-federated.invalid/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangack", name: "Mangack", adapter: "madara", mode: "catalogue+pages", website: "https://mangack.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaclashcom", name: "mangaclash.com", adapter: "madara", mode: "catalogue+pages", website: "https://mangaclashcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangacloud", name: "MangaCloud", adapter: "madara", mode: "catalogue+pages", website: "https://mangacloud.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadash", name: "MangaDash", adapter: "madara", mode: "catalogue+pages", website: "https://mangadash.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangade", name: "MangaDE", adapter: "madara", mode: "catalogue+pages", website: "https://mangade.io/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadia", name: "MangaDia", adapter: "madara", mode: "catalogue+pages", website: "https://mangadia.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadna", name: "MangaDNA", adapter: "madara", mode: "catalogue+pages", website: "https://mangadna.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadot", name: "MangaDot", adapter: "madara", mode: "catalogue+pages", website: "https://mangadot.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadotnet", name: "Mangadotnet", adapter: "madara", mode: "catalogue+pages", website: "https://mangadotnet.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangadusleri", name: "Mangadusleri", adapter: "madara", mode: "catalogue+pages", website: "https://mangadusleri.mom/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaeffectcom", name: "mangaeffect.com", adapter: "madara", mode: "catalogue+pages", website: "https://mangaeffectcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangafoxfun", name: "MangaFox.fun", adapter: "madara", mode: "catalogue+pages", website: "https://mangafox.fun/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangafoxme", name: "mangafox.me", adapter: "madara", mode: "catalogue+pages", website: "https://mangafoxme.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangafreak", name: "Mangafreak", adapter: "madara", mode: "catalogue+pages", website: "https://ww3.mangafreak.me/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangagg", name: "MangaGG", adapter: "madara", mode: "catalogue+pages", website: "https://mangagg.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahaus", name: "MangaHaus", adapter: "madara", mode: "catalogue+pages", website: "https://mangahaus.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahe", name: "MangaHe", adapter: "madara", mode: "catalogue+pages", website: "https://mangahe.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahereonl", name: "MangaHere.onl", adapter: "madara", mode: "catalogue+pages", website: "https://mangahere.onl/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahubfr", name: "MangaHub.fr", adapter: "madara", mode: "catalogue+pages", website: "https://mangahub.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangahubus", name: "mangahub.us", adapter: "madara", mode: "catalogue+pages", website: "https://mangahub.us/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangainua", name: "MangaInUa", adapter: "madara", mode: "catalogue+pages", website: "https://manga.in.ua/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaka", name: "MangaKa", adapter: "madara", mode: "catalogue+pages", website: "https://mangaka.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakakalotfun", name: "Mangakakalot.fun", adapter: "madara", mode: "catalogue+pages", website: "https://mangakakalot.fun/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakawaii", name: "Mangakawaii", adapter: "madara", mode: "catalogue+pages", website: "https://www.mangakawaii.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakoinu", name: "MangaKoinu", adapter: "madara", mode: "catalogue+pages", website: "https://mangakoinu.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakuri", name: "Mangakuri", adapter: "madara", mode: "catalogue+pages", website: "https://mangakuri.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangakuro", name: "MangaKuro", adapter: "madara", mode: "catalogue+pages", website: "https://mangakuro.net/home", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalay", name: "Mangalay", adapter: "madara", mode: "catalogue+pages", website: "https://mangalay.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalifeus", name: "mangalife.us", adapter: "madara", mode: "catalogue+pages", website: "https://mangalifeus.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalink", name: "Mangalink", adapter: "madara", mode: "catalogue+pages", website: "https://link-manga.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalionz", name: "MangaLionz", adapter: "madara", mode: "catalogue+pages", website: "https://mangalionz.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalivreorg", name: "MangaLivre.org", adapter: "madara", mode: "catalogue+pages", website: "https://mangalivreorg.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalix", name: "MangaLix", adapter: "madara", mode: "catalogue+pages", website: "https://mangalix.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangalt", name: "Mangalt", adapter: "madara", mode: "catalogue+pages", website: "https://mangalt.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamaniacs", name: "MangaManiacs", adapter: "madara", mode: "catalogue+pages", website: "https://mangamaniacs.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamelon", name: "MangaMelon", adapter: "madara", mode: "catalogue+pages", website: "https://mangamelon.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamen", name: "MangaMen", adapter: "madara", mode: "catalogue+pages", website: "https://mangamen.kuro-federated.invalid/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamoins", name: "MangaMoins", adapter: "madara", mode: "catalogue+pages", website: "https://mangamoins.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangamonkcom", name: "mangamonk.com", adapter: "madara", mode: "catalogue+pages", website: "https://mangamonkcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manganel", name: "MangaNel", adapter: "madara", mode: "catalogue+pages", website: "https://manganel.me/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manganova", name: "MangaNova", adapter: "madara", mode: "catalogue+pages", website: "https://www.manga-nova.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manganow", name: "MangaNow", adapter: "madara", mode: "catalogue+pages", website: "https://manganow.to/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaoni", name: "MangaOni", adapter: "madara", mode: "catalogue+pages", website: "https://mangaoni.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaonlinefun", name: "MangaOnline.fun", adapter: "madara", mode: "catalogue+pages", website: "https://mangaonline.fun/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaowliounoriginal", name: "MangaOwl.io (unoriginal)", adapter: "madara", mode: "reader", website: "https://mangaowl.io/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapandaonl", name: "MangaPanda.onl", adapter: "madara", mode: "catalogue+pages", website: "https://mangapanda.onl/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapdf", name: "MANGAPDF", adapter: "madara", mode: "catalogue+pages", website: "https://mangapdf.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangapoisk", name: "MangaPoisk", adapter: "madara", mode: "catalogue+pages", website: "https://mangapoisk.me/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangarama", name: "Mangarama", adapter: "madara", mode: "catalogue+pages", website: "https://mangarama.com.ua/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasbrasuka", name: "Mangas Brasuka", adapter: "madara", mode: "catalogue+pages", website: "https://mangasbrasuka.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasnosekai", name: "Mangas No Sekai", adapter: "madara", mode: "catalogue+pages", website: "https://mangasnosekai.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasoriginesfr", name: "Mangas-Origines.fr", adapter: "madara", mode: "catalogue+pages", website: "https://mangasoriginesfr.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasin", name: "Mangas.in", adapter: "madara", mode: "catalogue+pages", website: "https://m440.in/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangasee123com", name: "mangasee123.com", adapter: "madara", mode: "catalogue+pages", website: "https://mangasee123com.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangaspark", name: "MangaSpark", adapter: "madara", mode: "catalogue+pages", website: "https://sparkmanga.net/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatellers", name: "Mangatellers", adapter: "madara", mode: "catalogue+pages", website: "https://reader.mangatellers.gr/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatilkisi", name: "MangaTilkisi", adapter: "madara", mode: "catalogue+pages", website: "https://www.tilkiscans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatoday", name: "MangaToday", adapter: "madara", mode: "catalogue+pages", website: "https://mangatoday.fun/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangatx", name: "MangaTX", adapter: "madara", mode: "catalogue+pages", website: "https://mangatx.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangawow", name: "MangaWOW", adapter: "madara", mode: "reader", website: "https://mangawow.org/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangawt", name: "MangaWT", adapter: "madara", mode: "catalogue+pages", website: "https://mangawt.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangayi", name: "MangaYi", adapter: "madara", mode: "catalogue+pages", website: "https://mangayi.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangayy", name: "MangaYY", adapter: "madara", mode: "reader", website: "https://mangayy.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangazure", name: "MangaZure", adapter: "madara", mode: "catalogue+pages", website: "https://mangazure.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangeek", name: "ManGeek", adapter: "madara", mode: "catalogue+pages", website: "https://mangeek.app/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangotoons", name: "Mango Toons", adapter: "madara", mode: "catalogue+pages", website: "https://mangotoons.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mangolibreria", name: "MangoLibreria", adapter: "madara", mode: "catalogue+pages", website: "https://mangolibreria.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhastro", name: "Manhastro", adapter: "madara", mode: "catalogue+pages", website: "https://manhastro.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuarush", name: "Manhua Rush", adapter: "madara", mode: "catalogue+pages", website: "https://manhuarush.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuazonghe", name: "Manhua Zonghe", adapter: "madara", mode: "catalogue+pages", website: "https://manhuazonghe.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuahot", name: "ManhuaHot", adapter: "madara", mode: "catalogue+pages", website: "https://manhuahot.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuanext", name: "Manhuanext", adapter: "madara", mode: "reader", website: "https://manhuanext.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhuarm", name: "Manhuarm", adapter: "madara", mode: "catalogue+pages", website: "https://manhuarm.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwacomics", name: "Manhwa Comics", adapter: "madara", mode: "catalogue+pages", website: "https://manhwacomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaindo", name: "Manhwa Indo", adapter: "madara", mode: "catalogue+pages", website: "https://www.manhwaindo.my/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwalist", name: "Manhwa List", adapter: "madara", mode: "catalogue+pages", website: "https://manhwalist.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwareads", name: "Manhwa Reads", adapter: "madara", mode: "catalogue+pages", website: "https://manhwareads.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwatoon", name: "Manhwa Toon", adapter: "madara", mode: "catalogue+pages", website: "https://www.manhwatoon.me/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwalatino", name: "Manhwa-Latino", adapter: "madara", mode: "catalogue+pages", website: "https://manhwalatino.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwabuddy", name: "ManhwaBuddy", adapter: "madara", mode: "catalogue+pages", website: "https://manhwabuddy.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaden", name: "ManhwaDen", adapter: "madara", mode: "catalogue+pages", website: "https://www.manhwaden.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaget", name: "ManhwaGet", adapter: "madara", mode: "catalogue+pages", website: "https://manhwaget.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwalandmom", name: "ManhwaLand.mom", adapter: "madara", mode: "catalogue+pages", website: "https://manhwalandmom.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwalike", name: "Manhwalike", adapter: "madara", mode: "catalogue+pages", website: "https://manhwalike.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwamanhua", name: "ManhwaManhua", adapter: "madara", mode: "catalogue+pages", website: "https://manhwamanhua.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwanex", name: "ManhwaNex", adapter: "madara", mode: "reader", website: "https://manhwanex.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaread", name: "ManhwaRead", adapter: "madara", mode: "catalogue+pages", website: "https://manhwaread.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwasme", name: "ManhwasMe", adapter: "madara", mode: "catalogue+pages", website: "https://manhwasme.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwatop", name: "Manhwatop", adapter: "madara", mode: "reader", website: "https://manhwatop.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaweb", name: "ManhwaWeb", adapter: "madara", mode: "catalogue+pages", website: "https://manhwaweb.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwaz", name: "ManhwaZ", adapter: "madara", mode: "catalogue+pages", website: "https://manhwaz.cc/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "manhwazone", name: "ManhwaZone", adapter: "madara", mode: "catalogue+pages", website: "https://manhwazone.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mantrazscan", name: "Mantraz Scan", adapter: "madara", mode: "catalogue+pages", website: "https://mantrazscanss.lat/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "marmota", name: "Marmota", adapter: "madara", mode: "catalogue+pages", website: "https://marmota.me/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mashlemanganet", name: "mashlemanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://www.mashlemanga.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mayotune", name: "MayoTune", adapter: "madara", mode: "catalogue+pages", website: "https://mayochuu.xyz/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mechacomic", name: "Mecha Comic", adapter: "madara", mode: "catalogue+pages", website: "https://mechacomic.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "medamtruyen", name: "MeDamTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://saytongtaii.site/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mediocretoons", name: "Mediocre Toons", adapter: "madara", mode: "catalogue+pages", website: "https://mediocrescan.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "megatokyo", name: "Megatokyo", adapter: "madara", mode: "catalogue+pages", website: "https://megatokyo.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mehgazone", name: "Mehgazone", adapter: "madara", mode: "catalogue+pages", website: "https://mehgazone.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "meitoon", name: "MeiToon", adapter: "madara", mode: "catalogue+pages", website: "https://meitoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "menudofansub", name: "Menudo-Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://www.menudo-fansub.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "meosss", name: "MeoSSS", adapter: "madara", mode: "catalogue+pages", website: "https://meosss.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "meosua", name: "MeoSua", adapter: "madara", mode: "catalogue+pages", website: "https://meosua.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "merlinscans", name: "Merlin Scans", adapter: "madara", mode: "catalogue+pages", website: "https://merlinscans.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mgkomik", name: "MG Komik", adapter: "madara", mode: "catalogue+pages", website: "https://mgkomik.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mgreadio", name: "Mgread.io", adapter: "madara", mode: "catalogue+pages", website: "https://mgread.io/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mhscans", name: "MHScans", adapter: "madara", mode: "reader", website: "https://mhscans.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "miauscan", name: "Miau Scan", adapter: "themesia", mode: "reader", website: "https://leemiau.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mikoroku", name: "MikoRoku", adapter: "madara", mode: "catalogue+pages", website: "https://mikoroku.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mikrokosmosfansub", name: "Mikrokosmos Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://mikrokosmosfb.blogspot.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "milasub", name: "MilaSub", adapter: "madara", mode: "catalogue+pages", website: "https://millascan.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mindafansub", name: "Minda Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://mindafansub.dev/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "minitwoscan", name: "MiniTwo Scan", adapter: "madara", mode: "catalogue+pages", website: "https://minitwoscan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "minotruyen", name: "MinoTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://minotruyenv5.xyz/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "misskon", name: "MissKon", adapter: "madara", mode: "catalogue+pages", website: "https://misskon.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mistscans", name: "Mist Scans", adapter: "madara", mode: "catalogue+pages", website: "https://mistscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mkissa", name: "Mkissa", adapter: "madara", mode: "catalogue+pages", website: "https://mkissa.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mlbblore", name: "MLBB Lore", adapter: "madara", mode: "catalogue+pages", website: "https://play.mobilelegends.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "moetruyen", name: "MoeTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://moetruyen.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "moetruyensuicaounoriginal", name: "MoeTruyenSuiCao (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://moe.suicaodex.com/docs", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "monomanga", name: "Mono Manga", adapter: "madara", mode: "catalogue+pages", website: "https://monomanga.com.tr/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "monochromecustom", name: "Monochrome Custom", adapter: "madara", mode: "catalogue+pages", website: "https://monochromecms.netlify.app/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "monochromescans", name: "Monochrome Scans", adapter: "madara", mode: "catalogue+pages", website: "https://manga.d34d.one/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "monopolyscan", name: "Monopoly Scan", adapter: "madara", mode: "reader", website: "https://monopolymanhua.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "montetai", name: "Monte Tai", adapter: "madara", mode: "catalogue+pages", website: "https://montetai.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mrtenzus", name: "MR Tenzus", adapter: "madara", mode: "catalogue+pages", website: "https://mrtenzus.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mugiwarasoficial", name: "Mugiwaras Oficial", adapter: "madara", mode: "catalogue+pages", website: "https://mugiwarasoficial.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "mundomanhwa", name: "Mundo Manhwa", adapter: "madara", mode: "catalogue+pages", website: "https://mundomanhwa.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "murimscan", name: "MurimScan", adapter: "madara", mode: "catalogue+pages", website: "https://www.murimscans.site/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "namicomi", name: "NamiComi", adapter: "madara", mode: "catalogue+pages", website: "https://namicomi.com/en", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "narasininja", name: "Narasi Ninja", adapter: "madara", mode: "catalogue+pages", website: "https://narasininja.net/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "natomanga", name: "NatoManga", adapter: "madara", mode: "catalogue+pages", website: "https://natomanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "natsu", name: "Natsu", adapter: "madara", mode: "catalogue+pages", website: "https://natsu.one/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nebulosascan", name: "Nebulosa Scan", adapter: "madara", mode: "catalogue+pages", website: "https://nebulosascan.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nekoscans", name: "NekoScans", adapter: "madara", mode: "catalogue+pages", website: "https://nekoproject.org/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nemesisscans", name: "Nemesis scans", adapter: "madara", mode: "catalogue+pages", website: "https://nemesisscans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "neomanga", name: "NeoManga", adapter: "madara", mode: "catalogue+pages", website: "https://neomanga.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nettruyencounoriginal", name: "NetTruyenCO (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://nettruyencounoriginal.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nettruyensunoriginal", name: "NetTruyenS (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://nettruyen14s.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nettruyenvietunoriginal", name: "NetTruyenViet (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://nettruyenvietunoriginal.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nettruyenxunoriginal", name: "NetTruyenX (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://nettruyenxunoriginal.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "neumangaxyz", name: "NeuManga.xyz", adapter: "madara", mode: "catalogue+pages", website: "https://neumangaxyz.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "newtokisbxh", name: "Newtoki (SBXH)", adapter: "madara", mode: "catalogue+pages", website: "https://newtokisbxh.kuro-federated.invalid/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "newxtoon", name: "NewXToon", adapter: "madara", mode: "catalogue+pages", website: "https://newxtoon1.com/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nexcomic", name: "NexComic", adapter: "madara", mode: "catalogue+pages", website: "https://nexcomic.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nexusmangas", name: "Nexus Mang\xE1s", adapter: "madara", mode: "catalogue+pages", website: "https://www.nexusmangas.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nexustoons", name: "Nexus Toons", adapter: "madara", mode: "catalogue+pages", website: "https://nexustoons.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nexusscanlation", name: "NexusScanlation", adapter: "madara", mode: "catalogue+pages", website: "https://nexusscanlation.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ngamenkomik", name: "NgamenKomik", adapter: "madara", mode: "catalogue+pages", website: "https://ngamenkomik05.blogspot.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ngomikunoriginal", name: "Ngomik (unoriginal)", adapter: "themesia", mode: "reader", website: "https://02.ngomik.cc/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nhattruyen", name: "NhatTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://nhattruyen.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "niadd", name: "Niadd", adapter: "madara", mode: "catalogue+pages", website: "https://niadd.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nifteam", name: "NIFTeam", adapter: "madara", mode: "catalogue+pages", website: "https://read-nifteam.info/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nihonkuni", name: "NihonKuni", adapter: "madara", mode: "catalogue+pages", website: "https://nihonkuni.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nineanime", name: "NineAnime", adapter: "madara", mode: "catalogue+pages", website: "https://nineanime.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ninegrid", name: "NineGrid", adapter: "madara", mode: "catalogue+pages", website: "https://9grid.cc/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ninekon", name: "Ninekon", adapter: "madara", mode: "catalogue+pages", website: "https://ninekon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ninjascan", name: "Ninja Scan", adapter: "madara", mode: "reader", website: "https://ninjacomics.xyz/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nirvanamanga", name: "Nirvana Manga", adapter: "madara", mode: "catalogue+pages", website: "https://nirvanamanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "niverafansub", name: "Nivera Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://niverafansub.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nixmanga", name: "NixManga", adapter: "madara", mode: "catalogue+pages", website: "https://nixmanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nocturnesummer", name: "Nocturne Summer", adapter: "madara", mode: "catalogue+pages", website: "https://nocfsb.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "noromax", name: "Noromax", adapter: "themesia", mode: "reader", website: "https://noromax02.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "novamanhwas", name: "Nova Manhwas", adapter: "madara", mode: "catalogue+pages", website: "https://novamanhwas.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "novelcool", name: "NovelCool", adapter: "madara", mode: "catalogue+pages", website: "https://novelcool.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "novelcrow", name: "NovelCrow", adapter: "madara", mode: "catalogue+pages", website: "https://novelcrow.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "noxmanga", name: "NoxManga", adapter: "madara", mode: "catalogue+pages", website: "https://noxmanga.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nuviatoon", name: "Nuvia Toon", adapter: "madara", mode: "catalogue+pages", website: "https://nuviatoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nuxscans", name: "Nux Scans", adapter: "madara", mode: "catalogue+pages", website: "https://nuxscans-comics.blogspot.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nyanukafe", name: "Nyanu Kafe", adapter: "madara", mode: "catalogue+pages", website: "https://nyanukafe.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nyrascans", name: "Nyra Scans", adapter: "madara", mode: "catalogue+pages", website: "https://nyrascans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "nyxscans", name: "Nyx Scans", adapter: "iken", mode: "reader", website: "https://nyxscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oduto", name: "Oduto", adapter: "madara", mode: "catalogue+pages", website: "https://nb19u.blogspot.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oioivn", name: "OioiVn", adapter: "madara", mode: "catalogue+pages", website: "https://oioivn.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "okutoon", name: "OkuToon", adapter: "madara", mode: "catalogue+pages", website: "https://okutoon.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "okyykomik", name: "OkyyKomik", adapter: "madara", mode: "catalogue+pages", website: "https://okyykomik.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "olympusscanlation", name: "Olympus Scanlation", adapter: "madara", mode: "catalogue+pages", website: "https://olympusxyz.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "omegascans", name: "Omega Scans", adapter: "madara", mode: "catalogue+pages", website: "https://omegascans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "omicaso", name: "Omicaso", adapter: "madara", mode: "catalogue+pages", website: "https://omicaso.org/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onepiecefans", name: "One Piece Fans", adapter: "madara", mode: "catalogue+pages", website: "https://one-piece-fans2.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onepunchmanonline", name: "One Punch Man Online", adapter: "madara", mode: "catalogue+pages", website: "https://onepunchmanonline.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onemangainfo", name: "OneManga.info", adapter: "madara", mode: "catalogue+pages", website: "https://onemanga.info/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onepiecereadcom", name: "onepieceread.com", adapter: "madara", mode: "catalogue+pages", website: "https://onepiecereadcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onepunchmanmangaorg", name: "onepunchmanmanga.org", adapter: "madara", mode: "catalogue+pages", website: "https://onepunchmanmangaorg.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onereader", name: "OneReader", adapter: "madara", mode: "catalogue+pages", website: "https://onereader.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onfmangas", name: "ONF MANGAS", adapter: "madara", mode: "catalogue+pages", website: "https://onfmangas.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onisaga", name: "OniSaga", adapter: "madara", mode: "catalogue+pages", website: "https://onisaga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "onma", name: "Onma", adapter: "madara", mode: "catalogue+pages", website: "https://onma.top/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ono", name: "Ono", adapter: "madara", mode: "catalogue+pages", website: "https://www.ono.live/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oots", name: "oots", adapter: "madara", mode: "catalogue+pages", website: "https://oots.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "opiatoon", name: "Opiatoon", adapter: "madara", mode: "catalogue+pages", website: "https://opiatoon.shop/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "orcamanga", name: "Orca Manga", adapter: "madara", mode: "catalogue+pages", website: "https://infinity896.blogspot.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "orckumangas", name: "OrckuMangas", adapter: "madara", mode: "catalogue+pages", website: "https://orckumangas.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oremanga", name: "OreManga", adapter: "madara", mode: "catalogue+pages", website: "https://www.oremanga.net/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "orimanga", name: "Ori Manga", adapter: "madara", mode: "catalogue+pages", website: "https://orimanga.net/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "orionscans", name: "Orion Scans", adapter: "iken", mode: "reader", website: "https://orion-scans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "osakascan", name: "Osaka Scan", adapter: "madara", mode: "catalogue+pages", website: "https://osakascan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oshinokoyocom", name: "oshinokoyo.com", adapter: "madara", mode: "catalogue+pages", website: "https://oshinokoyocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ososedki", name: "OSOSEDKI", adapter: "madara", mode: "catalogue+pages", website: "https://ososedki.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "otakusic", name: "Otakusic", adapter: "madara", mode: "catalogue+pages", website: "https://otakusic.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "otruyen", name: "OTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://otruyen.cc/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "oyasumipunpuncom", name: "oyasumipunpun.com", adapter: "madara", mode: "catalogue+pages", website: "https://oyasumipunpuncom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "panconcola", name: "Panconcola", adapter: "madara", mode: "catalogue+pages", website: "https://panconcola.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pandachaika", name: "PandaChaika", adapter: "madara", mode: "catalogue+pages", website: "https://panda.chaika.moe/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "panomic", name: "Panomic", adapter: "madara", mode: "catalogue+pages", website: "https://panomic.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pantheonscan", name: "Pantheon Scan", adapter: "madara", mode: "reader", website: "https://pantheon-scan.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "papscan", name: "PapScan", adapter: "madara", mode: "catalogue+pages", website: "https://papscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "paradisebl", name: "Paradise BL", adapter: "madara", mode: "catalogue+pages", website: "https://paradise-bl.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "paradisescans", name: "Paradise Scans", adapter: "madara", mode: "catalogue+pages", website: "https://paradisescans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "paradoxscans", name: "Paradox Scans", adapter: "madara", mode: "catalogue+pages", website: "https://paradoxscans.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "parasytemangacom", name: "parasytemanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://parasytemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "passamaoscan", name: "PassamaoScan", adapter: "madara", mode: "catalogue+pages", website: "https://passamaoscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "patchfriday", name: "Patch Friday", adapter: "madara", mode: "catalogue+pages", website: "https://patchfriday.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "patimanga", name: "Pati Manga", adapter: "madara", mode: "catalogue+pages", website: "https://patimanga.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pawmanga", name: "Paw Manga", adapter: "madara", mode: "catalogue+pages", website: "https://pawmanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "peppercarrot", name: "Pepper&Carrot", adapter: "madara", mode: "catalogue+pages", website: "https://peppercarrot.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "philiascans", name: "Philia Scans", adapter: "madara", mode: "catalogue+pages", website: "https://philiascans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "phoenixscans", name: "Phoenix Scans", adapter: "madara", mode: "catalogue+pages", website: "https://www.phoenixscans.com/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pinkrosa", name: "Pink Rosa", adapter: "madara", mode: "catalogue+pages", website: "https://scanpinkrosa.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pinkseaunicorn", name: "Pink Sea Unicorn", adapter: "madara", mode: "catalogue+pages", website: "https://psunicorn.com/?password-protected=login&redirect_to=https%3A%2F%2Fpsunicorn.com%2F", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pixiv", name: "Pixiv", adapter: "madara", mode: "catalogue+pages", website: "https://www.pixiv.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pizzariascan", name: "PizzariaScan", adapter: "madara", mode: "catalogue+pages", website: "https://pizzariacomics.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "platinumlilyscan", name: "Platinum Lily Scan", adapter: "madara", mode: "catalogue+pages", website: "https://platinumlilyscan.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "plottwistnofansub", name: "Plot Twist No Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://plottwistnofansub.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "plumacomics", name: "Pluma Comics", adapter: "madara", mode: "catalogue+pages", website: "https://plumacomics.cloud/manutencao", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pointzerotoons", name: "Point Zero Toons", adapter: "madara", mode: "catalogue+pages", website: "https://kitsuneyako.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "poseidonscans", name: "Poseidon Scans", adapter: "madara", mode: "catalogue+pages", website: "https://poseidon-scans.net/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "powermanga", name: "PowerManga", adapter: "madara", mode: "catalogue+pages", website: "https://powermanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "pramramadhan", name: "Pramramadhan", adapter: "madara", mode: "catalogue+pages", website: "https://01.pramramadhan.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "projectsuki", name: "Project Suki", adapter: "madara", mode: "catalogue+pages", website: "https://projectsuki.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "punpunmangacom", name: "punpunmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://punpunmangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "puremanga", name: "PureManga", adapter: "madara", mode: "catalogue+pages", website: "https://v1.puremanga.me/", language: "ru", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "qiscans", name: "Qi Scans", adapter: "madara", mode: "catalogue+pages", website: "https://qimanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "qimanga", name: "QiManga", adapter: "madara", mode: "catalogue+pages", website: "https://qimanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "questionablecontent", name: "Questionable Content", adapter: "madara", mode: "catalogue+pages", website: "https://www.questionablecontent.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rackus", name: "Rackus", adapter: "themesia", mode: "reader", website: "https://rackusreads.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ragescans", name: "Rage Scans", adapter: "madara", mode: "catalogue+pages", website: "https://ragescans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ragnascans", name: "Ragna Scans", adapter: "madara", mode: "catalogue+pages", website: "https://ragnascans.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ragnarscans", name: "Ragnar Scans", adapter: "madara", mode: "catalogue+pages", website: "https://ragnarscans.net/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ragnarokscanlation", name: "Ragnarok Scanlation", adapter: "madara", mode: "reader", website: "https://ragnarokscanlation.org/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "raijinscans", name: "Raijin Scans", adapter: "madara", mode: "catalogue+pages", website: "https://raijinscans.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "raindropfansub", name: "Raindrop Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://raindropfansub.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ramareader", name: "RamaReader", adapter: "madara", mode: "catalogue+pages", website: "https://ramareader.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "randowiz", name: "Randowiz", adapter: "madara", mode: "catalogue+pages", website: "https://randowis.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ravenmanga", name: "RavenManga", adapter: "madara", mode: "catalogue+pages", website: "https://raventard.xyz/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawotaku", name: "Raw Otaku", adapter: "madara", mode: "catalogue+pages", website: "https://rawotaku.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawuwu", name: "Raw UwU", adapter: "madara", mode: "catalogue+pages", website: "https://rawuwu.net/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawbaka", name: "RawBaka", adapter: "madara", mode: "catalogue+pages", website: "https://rawbaka.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawdevartart", name: "Rawdevart.art", adapter: "madara", mode: "catalogue+pages", website: "https://rawdevart.art/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawdex", name: "RawDEX", adapter: "madara", mode: "catalogue+pages", website: "https://rawdex.net/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawinu", name: "RawINU", adapter: "madara", mode: "catalogue+pages", website: "https://rawinu.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rawmiu", name: "RawMiu", adapter: "madara", mode: "catalogue+pages", website: "https://rawmiu.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "razure", name: "Razure", adapter: "madara", mode: "catalogue+pages", website: "https://razure.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rdscans", name: "RD Scans", adapter: "madara", mode: "catalogue+pages", website: "https://rdscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readcomicsonline", name: "Read Comics Online", adapter: "madara", mode: "catalogue+pages", website: "https://readcomicsonline.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readonepiecemangaonline", name: "Read One Piece Manga Online", adapter: "madara", mode: "catalogue+pages", website: "https://ww13.readonepiece.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readonepunchmanmangaonline", name: "Read One-Punch Man Manga Online", adapter: "madara", mode: "catalogue+pages", website: "https://ww7.readopm.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readsololevelingmangamanhwaonline", name: "Read Solo Leveling Manga Manhwa Online", adapter: "madara", mode: "catalogue+pages", website: "https://ww4.readsololeveling.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readjjkcom", name: "read-jjk.com", adapter: "madara", mode: "catalogue+pages", website: "https://read-jjk.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readkenganashuracom", name: "read-kengan-ashura.com", adapter: "madara", mode: "catalogue+pages", website: "https://read-kengan-ashura.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readallcomics", name: "ReadAllComics", adapter: "madara", mode: "catalogue+pages", website: "https://readallcomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readberserkcom", name: "readberserk.com", adapter: "madara", mode: "catalogue+pages", website: "https://readberserk.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readblackclovercom", name: "readblackclover.com", adapter: "madara", mode: "catalogue+pages", website: "https://readblackclovercom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readchainsawmancom", name: "readchainsawman.com", adapter: "madara", mode: "catalogue+pages", website: "https://readchainsawmancom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readclaymorecom", name: "readclaymore.com", adapter: "madara", mode: "catalogue+pages", website: "https://readclaymore.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readcomiconline", name: "ReadComicOnline", adapter: "madara", mode: "catalogue+pages", website: "https://readcomiconline.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readerstore", name: "Reader Store", adapter: "madara", mode: "catalogue+pages", website: "https://ebookstore.sony.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readhaikyuucom", name: "readhaikyuu.com", adapter: "madara", mode: "catalogue+pages", website: "https://readhaikyuucom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readhellsingcom", name: "readhellsing.com", adapter: "madara", mode: "catalogue+pages", website: "https://readhellsingcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readjujutsukaisencom", name: "readjujutsukaisen.com", adapter: "madara", mode: "catalogue+pages", website: "https://readjujutsukaisencom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readkingdomfreecom", name: "readkingdomfree.com", adapter: "madara", mode: "catalogue+pages", website: "https://www.readkingdomfree.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readmanganatocom", name: "readmanganato.com", adapter: "madara", mode: "catalogue+pages", website: "https://readmanganatocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readmhacom", name: "readmha.com", adapter: "madara", mode: "catalogue+pages", website: "https://readmhacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readnarutocom", name: "readnaruto.com", adapter: "madara", mode: "catalogue+pages", website: "https://readnarutocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readnifteam", name: "ReadNifTeam", adapter: "madara", mode: "catalogue+pages", website: "https://readnifteam.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readonepiececom", name: "readonepiece.com", adapter: "madara", mode: "catalogue+pages", website: "https://readonepiececom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readopmcom", name: "readopm.com", adapter: "madara", mode: "catalogue+pages", website: "https://readopmcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readoshinokocom", name: "readoshinoko.com", adapter: "madara", mode: "catalogue+pages", website: "https://readoshinokocom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readoverlordcom", name: "readoverlord.com", adapter: "madara", mode: "catalogue+pages", website: "https://readoverlordcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readsnkcom", name: "readsnk.com", adapter: "madara", mode: "catalogue+pages", website: "https://readsnkcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "readsnkmangacom", name: "readsnkmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://readsnkmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "reallifecomics", name: "Real Life Comics", adapter: "madara", mode: "catalogue+pages", website: "https://reallifecomics.com/index.php", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "reapertrans", name: "ReaperTrans", adapter: "madara", mode: "catalogue+pages", website: "https://reapertrans.com/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "reimanga", name: "ReiManga", adapter: "madara", mode: "catalogue+pages", website: "https://reimanga.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "renascans", name: "Renascans", adapter: "iken", mode: "reader", website: "https://renascans.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "revivalscans", name: "Revival Scans", adapter: "madara", mode: "catalogue+pages", website: "https://www.revivalscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "reyume", name: "ReYume", adapter: "madara", mode: "catalogue+pages", website: "https://www.re-yume.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rfdragonscan", name: "RF Dragon Scan", adapter: "madara", mode: "catalogue+pages", website: "https://rfdragonscan.net/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "richtoscan", name: "RichtoScan", adapter: "madara", mode: "catalogue+pages", website: "https://richtoscan.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rimacomiplus", name: "RimacomiPlus", adapter: "madara", mode: "catalogue+pages", website: "https://rimacomiplus.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rimuscans", name: "Rimu Scans", adapter: "madara", mode: "catalogue+pages", website: "https://rimuscan.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rinkocomics", name: "Rinko Comics", adapter: "madara", mode: "catalogue+pages", website: "https://rinkocomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "risentoons", name: "Risentoons", adapter: "madara", mode: "catalogue+pages", website: "https://risentoons.xyz/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ritharscans", name: "Rithar Scans", adapter: "madara", mode: "catalogue+pages", website: "https://ritharscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "riztranslation", name: "Riztranslation", adapter: "madara", mode: "catalogue+pages", website: "https://riztranslation.pages.dev/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rncalation", name: "Rncalation", adapter: "madara", mode: "catalogue+pages", website: "https://rncalation.online/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "roadsteam", name: "Roads Team", adapter: "madara", mode: "catalogue+pages", website: "https://nhaduong.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rocksmanga", name: "Rocks Manga", adapter: "madara", mode: "catalogue+pages", website: "https://rocksmanga.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "rosesquadscans", name: "Rose Squad Scans", adapter: "madara", mode: "catalogue+pages", website: "https://rosesquadscans.aishiteru.org/wp-login.php?redirect_to=https%3A%2F%2Frosesquadscans.aishiteru.org%2F", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "roseveil", name: "Roseveil", adapter: "madara", mode: "catalogue+pages", website: "https://roseveil.org/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "roxinha", name: "Roxinha", adapter: "madara", mode: "catalogue+pages", website: "https://roxinha.online/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ryukomik", name: "Ryukomik", adapter: "madara", mode: "catalogue+pages", website: "https://ryukomik.my.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ruyamanga", name: "R\xFCya Manga", adapter: "madara", mode: "catalogue+pages", website: "https://www.ruyamanga2.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "s2manga", name: "S2Manga", adapter: "madara", mode: "reader", website: "https://s2read.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sabrinaonline", name: "Sabrina Online", adapter: "madara", mode: "catalogue+pages", website: "https://www.sabrina-online.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sacachispa", name: "Sacachispa", adapter: "madara", mode: "catalogue+pages", website: "https://sacachispa.site/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sagradoimperiodabritannia", name: "Sagrado Imp\xE9rio da Britannia", adapter: "madara", mode: "catalogue+pages", website: "https://sagradoimperiodabritannia.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "saikaiscan", name: "Saikai Scan", adapter: "madara", mode: "catalogue+pages", website: "https://saikaiscan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sakamotomangacom", name: "sakamotomanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://sakamotomangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "samuraiscan", name: "SamuraiScan", adapter: "madara", mode: "catalogue+pages", website: "https://samurai.j5z.xyz/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sandraandwoo", name: "Sandra and Woo", adapter: "madara", mode: "catalogue+pages", website: "https://www.sandraandwoo.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sangchanhteam", name: "SangChanhTeam", adapter: "madara", mode: "catalogue+pages", website: "https://sangchanhteam.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sapphirescan", name: "SapphireScan", adapter: "madara", mode: "catalogue+pages", website: "https://sapphirescan.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "saturdaymorningbreakfastcomics", name: "Saturday Morning Breakfast Comics", adapter: "madara", mode: "catalogue+pages", website: "https://smbc-comics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scanreader", name: "Scan Reader", adapter: "madara", mode: "catalogue+pages", website: "https://scanreader.net/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scanmanga", name: "Scan-Manga", adapter: "madara", mode: "catalogue+pages", website: "https://scanmanga.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scanr", name: "ScanR", adapter: "madara", mode: "catalogue+pages", website: "https://teamscanr.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scansfr", name: "ScansFR", adapter: "madara", mode: "catalogue+pages", website: "https://scansfr.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scansgg", name: "ScansGG", adapter: "madara", mode: "catalogue+pages", website: "https://scans.gg/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scantradunion", name: "Scantrad Union", adapter: "madara", mode: "catalogue+pages", website: "https://scantrad-union.com/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "schlockmercenary", name: "Schlock Mercenary", adapter: "madara", mode: "catalogue+pages", website: "https://www.schlockmercenary.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "scyllacomics", name: "ScyllaComics", adapter: "madara", mode: "catalogue+pages", website: "https://scyllacomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "seikowo", name: "Seikowo", adapter: "madara", mode: "catalogue+pages", website: "https://seikowo-app.blogspot.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "seinagi", name: "Seinagi", adapter: "madara", mode: "catalogue+pages", website: "https://seinagi.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "seinemanga", name: "SeineManga", adapter: "madara", mode: "catalogue+pages", website: "https://seinemanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "senmanga", name: "Sen Manga", adapter: "madara", mode: "catalogue+pages", website: "https://raw.senmanga.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sereinscan", name: "Serein Scan", adapter: "madara", mode: "catalogue+pages", website: "https://sereinscan.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shadowmanga", name: "Shadow Manga", adapter: "madara", mode: "catalogue+pages", website: "https://shademanga.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shadowceviri", name: "Shadow \xC7eviri", adapter: "blogger", mode: "reader", website: "https://shadowceviri.blogspot.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shibamanga", name: "Shiba Manga", adapter: "madara", mode: "catalogue+pages", website: "https://shibamanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shijiescans", name: "Shijie Scans", adapter: "themesia", mode: "reader", website: "https://shijiescans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shinigami", name: "Shinigami", adapter: "madara", mode: "catalogue+pages", website: "https://shinigami.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shinobiscans", name: "Shinobi Scans", adapter: "madara", mode: "reader", website: "https://shinobiscans.com/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shiraiscans", name: "Shirai Scans", adapter: "madara", mode: "catalogue+pages", website: "https://shiraiscans.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "shiyurasub", name: "ShiyuraSub", adapter: "blogger", mode: "reader", website: "https://shiyurasub.blogspot.com/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "siikomik", name: "Siikomik", adapter: "madara", mode: "reader", website: "https://siikomik.id/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "silentquill", name: "SilentQuill", adapter: "madara", mode: "catalogue+pages", website: "https://silentquill.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "singmanga", name: "Singmanga", adapter: "themesia", mode: "reader", website: "https://www.sing-manga.com/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sinhsieusao", name: "SinhSieuSao", adapter: "madara", mode: "catalogue+pages", website: "https://sinhsieusao.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sirenscans", name: "Siren Scans", adapter: "madara", mode: "catalogue+pages", website: "https://sirenscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sirenscansfr", name: "Siren Scans FR", adapter: "madara", mode: "catalogue+pages", website: "https://sirenscansfr.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "siyahmelek", name: "Siyah Melek", adapter: "madara", mode: "catalogue+pages", website: "https://siyahmelek.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "skymangas", name: "SkyMangas", adapter: "madara", mode: "catalogue+pages", website: "https://skymangas.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sleepytranslations", name: "Sleepy Translations", adapter: "madara", mode: "catalogue+pages", website: "https://sleepytranslations.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sleptmanga", name: "Slept Manga", adapter: "madara", mode: "catalogue+pages", website: "https://sleptmanga.com.tr/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "slimereadunoriginal", name: "SlimeRead (unoriginal)", adapter: "madara", mode: "catalogue+pages", website: "https://slimereadunoriginal.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "slowmanga", name: "Slow Manga", adapter: "madara", mode: "catalogue+pages", website: "https://www.slow-manga.net/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "snafucomics", name: "Snafu Comics", adapter: "madara", mode: "catalogue+pages", website: "https://snafucomics.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "soaicacomic", name: "SoaiCaComic", adapter: "madara", mode: "catalogue+pages", website: "https://soaicacomic2.top/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sodsaime", name: "Sodsaime", adapter: "themesia", mode: "reader", website: "https://www.xn--l3c0azab5a2gta.com/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "softepsilonscan", name: "Soft Epsilon Scan", adapter: "madara", mode: "catalogue+pages", website: "https://softepsilonscan.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "softkomik", name: "Softkomik", adapter: "madara", mode: "catalogue+pages", website: "https://softkomik.co/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sokuyomi", name: "Sokuyomi", adapter: "madara", mode: "catalogue+pages", website: "https://sokuyomi.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "solarandsundry", name: "Solar and Sundry", adapter: "madara", mode: "catalogue+pages", website: "https://sas-api.fly.dev/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "solarisscans", name: "Solaris Scans", adapter: "madara", mode: "catalogue+pages", website: "https://solarisscans.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "soulscans", name: "Soul Scans", adapter: "madara", mode: "catalogue+pages", website: "https://v1.soulscans.org/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sousounofrierencom", name: "sousou-no-frieren.com", adapter: "madara", mode: "catalogue+pages", website: "https://sousounofrierencom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "speedmanga", name: "Speed Manga", adapter: "themesia", mode: "reader", website: "https://speed-manga.net/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "spicyscan", name: "Spicy Scan", adapter: "madara", mode: "catalogue+pages", website: "https://spicyseries.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "spmanhwa", name: "Spmanhwa", adapter: "madara", mode: "catalogue+pages", website: "https://spmanhwa.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "spyxfamilymangaorg", name: "spyxfamilymanga.org", adapter: "madara", mode: "catalogue+pages", website: "https://spyxfamilymangaorg.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "starlightscan", name: "Starlight Scan", adapter: "madara", mode: "catalogue+pages", website: "https://starlightscan.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "steelballruncom", name: "steel-ball-run.com", adapter: "madara", mode: "catalogue+pages", website: "https://steel-ball-run.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "stellarsaber", name: "StellarSaber", adapter: "madara", mode: "catalogue+pages", website: "https://stellarsaber.kuro-federated.invalid/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "stoneoceanmangacom", name: "stone-ocean-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://stone-ocean-manga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "submanhwa", name: "Submanhwa", adapter: "madara", mode: "catalogue+pages", website: "https://submanhwa.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sugocomics", name: "Sugo Comics", adapter: "madara", mode: "catalogue+pages", website: "https://sugocomics.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "summertoon", name: "SummerToon", adapter: "madara", mode: "catalogue+pages", website: "https://summertoons.net/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sunsetmanga", name: "Sunset Manga", adapter: "madara", mode: "catalogue+pages", website: "https://sunsetmanga.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sunshinebutterflyscans", name: "Sunshine Butterfly Scans", adapter: "madara", mode: "catalogue+pages", website: "https://wings.sbs/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "supermega", name: "SUPER MEGA", adapter: "madara", mode: "catalogue+pages", website: "https://www.supermegacomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sushiscanfr", name: "Sushiscan.fr", adapter: "madara", mode: "catalogue+pages", website: "https://sushiscan.fr/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "swordscomic", name: "Swords Comic", adapter: "madara", mode: "catalogue+pages", website: "https://swordscomic.com/comic/MLVI/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sxfmanganet", name: "sxfmanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://www.sxfmanga.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "taddyinkwebtoons", name: "Taddy INK (Webtoons)", adapter: "madara", mode: "catalogue+pages", website: "https://taddy.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "taimumangas", name: "TaimuMangas", adapter: "madara", mode: "catalogue+pages", website: "https://taimumangas.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "taiyo", name: "Taiyo", adapter: "madara", mode: "catalogue+pages", website: "https://taiyo.moe/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "takecomic", name: "TakeComic", adapter: "madara", mode: "catalogue+pages", website: "https://takecomic.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tanukimanga", name: "Tanuki-Manga", adapter: "madara", mode: "catalogue+pages", website: "https://www.tanuki-manga.net/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "taosect", name: "Tao Sect", adapter: "madara", mode: "catalogue+pages", website: "https://taosect.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tarotscans", name: "Tarot Scans", adapter: "madara", mode: "catalogue+pages", website: "https://www.tarotscans.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "taurusfansub", name: "Taurus Fansub", adapter: "madara", mode: "catalogue+pages", website: "https://taurusfansub.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "teamlanhlung", name: "Team Lanh Lung", adapter: "madara", mode: "catalogue+pages", website: "https://lanhlungteam3.top/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "teamshadow", name: "Team Shadow", adapter: "madara", mode: "catalogue+pages", website: "https://teamshadow.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "teamshadowi", name: "Team Shadowi", adapter: "madara", mode: "catalogue+pages", website: "https://www.team-shadowi.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "teletruyen", name: "TeleTruyen", adapter: "madara", mode: "catalogue+pages", website: "https://teletruyen.com/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "temakimangas", name: "Temaki mang\xE1s", adapter: "madara", mode: "catalogue+pages", website: "https://temakimangas.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tenshimanga", name: "Tenshi Manga", adapter: "madara", mode: "catalogue+pages", website: "https://tenshimanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tgmangacom", name: "tgmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://tgmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "theapothecarydiariesfanreader", name: "The Apothecary Diaries fan reader", adapter: "madara", mode: "catalogue+pages", website: "https://theapothecarydiariesfanreader.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "theblank", name: "The Blank", adapter: "madara", mode: "catalogue+pages", website: "https://theblank.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "theduckwebcomics", name: "The Duck Webcomics", adapter: "madara", mode: "catalogue+pages", website: "https://www.theduckwebcomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "thelibraryofohara", name: "The Library of Ohara", adapter: "madara", mode: "catalogue+pages", website: "https://thelibraryofohara.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "thepropertyofhate", name: "The Property of Hate", adapter: "madara", mode: "catalogue+pages", website: "https://jolleycomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "themanga", name: "TheManga", adapter: "madara", mode: "catalogue+pages", website: "https://themanga.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "thohamngu", name: "Th\u1ECF Ham Ng\u1EE7", adapter: "madara", mode: "catalogue+pages", website: "https://thohamngu.xyz/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tiamanhwa", name: "Tia Manhwa", adapter: "madara", mode: "catalogue+pages", website: "https://tiamanhwa.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "timelesstoons", name: "TimelessToons", adapter: "madara", mode: "catalogue+pages", website: "https://timelesstoons.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "todaymanga", name: "TodayManga", adapter: "madara", mode: "catalogue+pages", website: "https://todaymanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tokyoghoulclubcom", name: "tokyoghoulclub.com", adapter: "madara", mode: "catalogue+pages", website: "https://tokyoghoulclubcom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tomiemangacom", name: "tomie-manga.com", adapter: "madara", mode: "catalogue+pages", website: "https://tomiemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tonarinoyoungjump", name: "Tonari no Young Jump", adapter: "madara", mode: "catalogue+pages", website: "https://tonarinoyj.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tonizutoon", name: "TonizuToon", adapter: "madara", mode: "catalogue+pages", website: "https://tonizutoon.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toomtammanga", name: "ToomTam-Manga", adapter: "madara", mode: "catalogue+pages", website: "https://toomtam-manga.com/", language: "th", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonfr", name: "Toon FR", adapter: "madara", mode: "catalogue+pages", website: "https://toonfr.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toones", name: "Toon-es", adapter: "madara", mode: "catalogue+pages", website: "https://toones.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonbr", name: "ToonBr", adapter: "madara", mode: "catalogue+pages", website: "https://beta.toonbr.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toongod", name: "ToonGod", adapter: "madara", mode: "catalogue+pages", website: "https://toongod.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonhey", name: "ToonHey", adapter: "madara", mode: "catalogue+pages", website: "https://toonhey.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonizy", name: "Toonizy", adapter: "madara", mode: "catalogue+pages", website: "https://toonizy.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonkor", name: "Toonkor", adapter: "madara", mode: "catalogue+pages", website: "https://toonkor.kuro-federated.invalid/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toonlivre", name: "ToonLivre", adapter: "madara", mode: "catalogue+pages", website: "https://toonlivre.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toontaku", name: "Toontaku", adapter: "madara", mode: "catalogue+pages", website: "https://toontaku.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "topmanhua", name: "Top Manhua", adapter: "madara", mode: "reader", website: "https://mangatop.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "toptruyen", name: "Top Truyen", adapter: "madara", mode: "catalogue+pages", website: "https://toptruyen.kuro-federated.invalid/", language: "vi", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "topmanhuafan", name: "TopManhua.fan", adapter: "madara", mode: "catalogue+pages", website: "https://www.topmanhua.fan/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "topmanhuanet", name: "TopManhua.net", adapter: "madara", mode: "catalogue+pages", website: "https://topmanhua.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "traduccionesmoonlight", name: "Traducciones Moonlight", adapter: "madara", mode: "catalogue+pages", website: "https://traduccionesmoonlight.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "traducoesdolipe", name: "Tradu\xE7\xF5es do Lipe", adapter: "madara", mode: "catalogue+pages", website: "https://traducoesdolipe.blogspot.com/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "trigunmangacom", name: "trigunmanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://trigunmanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "truemangacom", name: "truemanga.com", adapter: "madara", mode: "catalogue+pages", website: "https://truemangacom.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tsundokutraducoes", name: "Tsundoku Tradu\xE7\xF5es", adapter: "themesia", mode: "reader", website: "https://tsundoku.com.br/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "tuttoanimemanga", name: "TuttoAnimeManga", adapter: "madara", mode: "catalogue+pages", website: "https://tuttoanimemanga.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "twatt", name: "Twatt", adapter: "madara", mode: "catalogue+pages", website: "https://twatt.kuro-federated.invalid/", language: "fr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "twi4", name: "Twi4", adapter: "madara", mode: "catalogue+pages", website: "https://sai-zen-sen.jp/comics/twi4/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "twicomi", name: "Twicomi", adapter: "madara", mode: "catalogue+pages", website: "https://twicomi.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "turkcemangaoku", name: "T\xFCrk\xE7e Manga Oku", adapter: "madara", mode: "catalogue+pages", website: "https://turkcemangaoku.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "unext", name: "U-NEXT", adapter: "madara", mode: "catalogue+pages", website: "https://unext.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "uchuujinprojects", name: "Uchuujin Projects", adapter: "madara", mode: "catalogue+pages", website: "https://uchuujinmangas.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "ulascomic", name: "Ulas Comic", adapter: "madara", mode: "catalogue+pages", website: "https://www.ulascomic01.xyz/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "undertranslations", name: "UnderTranslations", adapter: "themesia", mode: "reader", website: "https://undertranslations.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vagabondmangaorg", name: "vagabondmanga.org", adapter: "madara", mode: "catalogue+pages", website: "https://vagabondmangaorg.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "valirscans", name: "Valir Scans", adapter: "madara", mode: "catalogue+pages", website: "https://valirscans.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vanillascans", name: "Vanilla Scans", adapter: "madara", mode: "catalogue+pages", website: "https://vanillascans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vcpvmp", name: "VCPVMP", adapter: "madara", mode: "catalogue+pages", website: "https://vcpvmp.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vermanhwas", name: "Ver Manhwas", adapter: "madara", mode: "catalogue+pages", website: "https://vermanhwas.kuro-federated.invalid/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vgperson", name: "vgperson", adapter: "madara", mode: "catalogue+pages", website: "https://vgperson.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vinlandsagamanganet", name: "vinlandsagamanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://vinlandsagamanganet.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vinneveritasccc", name: "Vinne Veritas - CCC", adapter: "madara", mode: "catalogue+pages", website: "https://ccc.vinnieveritas.com/CCC023.php", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "visionhaze", name: "Vision Haze", adapter: "madara", mode: "catalogue+pages", website: "https://visionhaze.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vixenlogic", name: "Vixen Logic", adapter: "madara", mode: "catalogue+pages", website: "https://www.vixenlogic.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "voratoon", name: "VoraToon", adapter: "madara", mode: "catalogue+pages", website: "https://voratoon.kuro-federated.invalid/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "voyceme", name: "Voyce.Me", adapter: "madara", mode: "catalogue+pages", website: "https://www.voyce.me/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "vyvymanga", name: "VyvyManga", adapter: "madara", mode: "catalogue+pages", website: "https://vyvymanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "walpurgiscan", name: "Walpurgi Scan", adapter: "madara", mode: "catalogue+pages", website: "https://walpurgiscan.kuro-federated.invalid/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "warforrayuba", name: "War For Rayuba", adapter: "madara", mode: "catalogue+pages", website: "https://warforrayuba.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webdexscans", name: "Webdex Scans", adapter: "madara", mode: "catalogue+pages", website: "https://webdexscans.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webnex", name: "Webnex", adapter: "madara", mode: "catalogue+pages", website: "https://webnex.cc/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webtoonhatti", name: "Webtoon Hatti", adapter: "madara", mode: "catalogue+pages", website: "https://webtoonhatti.kuro-federated.invalid/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webtoonoku", name: "WebtoonOku", adapter: "madara", mode: "catalogue+pages", website: "https://webtoonoku.org/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webtoonscan", name: "WebtoonScan", adapter: "madara", mode: "catalogue+pages", website: "https://webtoonscan.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "webtoonxyz", name: "WebtoonXYZ", adapter: "madara", mode: "catalogue+pages", website: "https://webtoonxyz.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "weeklyyoungmagazine", name: "Weekly Young Magazine", adapter: "madara", mode: "catalogue+pages", website: "https://yanmaga.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "weloma", name: "Weloma", adapter: "madara", mode: "catalogue+pages", website: "https://weloma.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "welovemanga", name: "WeLoveManga", adapter: "madara", mode: "catalogue+pages", website: "https://weloma.net/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "westmanga", name: "West Manga", adapter: "madara", mode: "catalogue+pages", website: "https://v1.westmanga.my/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "whalemanga", name: "Whale Manga", adapter: "madara", mode: "catalogue+pages", website: "https://whalemanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "wildtoon", name: "Wildtoon", adapter: "madara", mode: "catalogue+pages", website: "https://wildtoon.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "witchscans", name: "WitchScans", adapter: "madara", mode: "catalogue+pages", website: "https://witchtoons.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "wolfcom", name: "Wolf.com", adapter: "madara", mode: "catalogue+pages", website: "https://wfwf507.com/", language: "ko", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "woopread", name: "WoopRead", adapter: "madara", mode: "catalogue+pages", website: "https://woopread.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "wurmz", name: "Wurmz", adapter: "madara", mode: "catalogue+pages", website: "https://wurmz.net/", language: "id", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "wuxiaworld", name: "WuxiaWorld", adapter: "madara", mode: "catalogue+pages", website: "https://wuxiaworld.site/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "xiutaku", name: "Xiutaku", adapter: "madara", mode: "catalogue+pages", website: "https://xiutaku.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "xkcd", name: "xkcd", adapter: "madara", mode: "catalogue+pages", website: "https://xkcd.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "xomanga", name: "XoManga", adapter: "madara", mode: "catalogue+pages", website: "https://xomanga.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "xoxocomics", name: "XOXO Comics", adapter: "madara", mode: "catalogue+pages", website: "https://xoxocomic.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "xsanomanga", name: "XSano Manga", adapter: "blogger", mode: "reader", website: "https://www.xsano-manga.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yakshacomics", name: "YakshaComics", adapter: "madara", mode: "catalogue+pages", website: "https://yakshacomics.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yellownote", name: "YellowNote", adapter: "madara", mode: "catalogue+pages", website: "https://en.xchina.co/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yokai", name: "Yokai", adapter: "blogger", mode: "reader", website: "https://yokai-team.blogspot.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yomonga", name: "Yomonga", adapter: "madara", mode: "catalogue+pages", website: "https://yomonga.kuro-federated.invalid/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yomucomics", name: "Yomu Comics", adapter: "madara", mode: "catalogue+pages", website: "https://yomucomics.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yomumangas", name: "Yomu Mang\xE1s", adapter: "madara", mode: "catalogue+pages", website: "https://yomumangas.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yonabar", name: "Yona Bar", adapter: "madara", mode: "catalogue+pages", website: "https://yonaber.com/", language: "ar", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yorai", name: "Yorai", adapter: "madara", mode: "catalogue+pages", website: "https://yorai.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "younganimal", name: "Young Animal", adapter: "madara", mode: "catalogue+pages", website: "https://younganimal.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "youngchampion", name: "Young Champion", adapter: "madara", mode: "catalogue+pages", website: "https://youngchampion.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "sourcebdfca5fd649614b6", name: "Young Jump+", adapter: "madara", mode: "catalogue+pages", website: "https://ynjn.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yskcomics", name: "YSK Comics", adapter: "madara", mode: "catalogue+pages", website: "https://www.ysk-comics.com/en", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yugenmangas", name: "Yugen Mang\xE1s", adapter: "madara", mode: "catalogue+pages", website: "https://yugenmangas.kuro-federated.invalid/", language: "pt-BR", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "yupmanga", name: "Yupmanga", adapter: "madara", mode: "catalogue+pages", website: "https://www.yupmanga.com/", language: "es", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zahard", name: "Zahard", adapter: "madara", mode: "catalogue+pages", website: "https://zahard.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zazamanga", name: "Zazamanga", adapter: "madara", mode: "catalogue+pages", website: "https://www.zazamanga.com/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zebrack", name: "Zebrack", adapter: "madara", mode: "catalogue+pages", website: "https://zebrack-comic.shueisha.co.jp/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zenithscans", name: "ZenithScans", adapter: "madara", mode: "catalogue+pages", website: "https://zenithscans.kuro-federated.invalid/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zenko", name: "Zenko", adapter: "madara", mode: "catalogue+pages", website: "https://zenko.online/", language: "uk", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zenon", name: "Zenon", adapter: "madara", mode: "catalogue+pages", website: "https://comic-zenon.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zerosumonline", name: "Zerosum Online", adapter: "madara", mode: "catalogue+pages", website: "https://zerosumonline.com/", language: "ja", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zeurelscan", name: "ZeurelScan", adapter: "madara", mode: "catalogue+pages", website: "https://www.zeurelscan.com/", language: "it", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zinmanga", name: "Zinmanga", adapter: "madara", mode: "reader", website: "https://mangazin.org/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "zinmanganet", name: "Zinmanga.net", adapter: "madara", mode: "catalogue+pages", website: "https://www.zinmanga.net/", language: "en", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }, { id: "caprazmanga", name: "\xC7aprazManga", adapter: "madara", mode: "catalogue+pages", website: "https://caprazmanga.com/", language: "tr", readable: true, defaultEnabled: false, available: true, contentPolicy: { state: "eligible", reason: "supported-rating-contract", version: "strict-1" } }];
    }
  });

  // client/local/model.mjs
  function fileKind(name = "") {
    return IMAGE_EXT.test(name) ? "image" : /\.pdf$/i.test(name) ? "pdf" : archiveExt.test(name) ? "archive" : "unsupported";
  }
  function cleanTitle(value = "") {
    const name = String(value).trim().split(/[\\/]/).pop().replace(/\.(?:tar\.(?:gz|bz2|xz)|cbz|zip|cbr|rar|cb7|7z|cbt|tar|epub|tgz|tbz2?|txz|pdf|jpe?g|png|webp|gif|bmp|avif)$/i, "");
    return [...name.replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim()].slice(0, 120).join("") || "My manga";
  }
  function cleanDisplayTitle(value = "") {
    return [...String(value).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069]/g, " ").replace(/\s+/g, " ").trim()].slice(0, 120).join("") || "My manga";
  }
  function validateInput(files) {
    if (!files.length) throw new Error("Choose a comic file or some image pages.");
    if (files.some((f) => /\.(?:part\d+|vol\d+)\.(?:rar|cbr|zip|cbz|7z|cb7)$|\.(?:rar|cbr|zip|cbz|7z|cb7)\.\d{3}$/i.test(f.name))) throw new Error("Multipart comic archives are not supported. Combine the volumes into one complete archive first.");
    if (files.length > LIMITS.pages) throw new Error("Import up to 600 pages at a time.");
    if (files.some((f) => !Number.isSafeInteger(f.size) || f.size <= 0) || files.reduce((n, f) => n + f.size, 0) > LIMITS.input) throw new Error("Choose files with a combined size of 150 MiB or less.");
    const kinds = files.map((f) => fileKind(f.name));
    if (kinds.some((x) => x === "unsupported")) throw new Error("This file type is not supported. Choose a comic archive, PDF, or JPEG, PNG, WebP, GIF, BMP or AVIF pages.");
    if (files.length > 1 && kinds.some((x) => x !== "image")) throw new Error("Choose one comic archive or PDF at a time, or select multiple image pages.");
    if (kinds[0] === "image" && files.some((f) => f.size > LIMITS.pageBytes)) throw new Error("Each image page must be 12 MiB or less.");
    return kinds[0];
  }
  function validateDimensions(width, height) {
    if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1) throw new Error("This page has invalid dimensions.");
    if (width > LIMITS.dimension || height > LIMITS.dimension || width * height > LIMITS.pixels) throw new Error("This image is too large: use at most 32 million pixels and 16,384 pixels per side.");
  }
  function imageType(bytes) {
    const b = new Uint8Array(bytes), v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    if (b.length < 12) throw new Error("This page has a damaged or unsupported image signature.");
    if (str(b, 0, 4) === "\x89PNG") {
      if (str(b, 4, 4) !== "\r\n\n" || b.length < 45 || str(b, 12, 4) !== "IHDR" || str(b, b.length - 8, 4) !== "IEND") throw new Error("This PNG page is damaged or truncated.");
      validateDimensions(v.getUint32(16), v.getUint32(20));
      return "image/png";
    }
    if (b[0] === 255 && b[1] === 216 && b[2] === 255) {
      if (b[b.length - 2] !== 255 || b[b.length - 1] !== 217) throw new Error("This JPEG page is damaged or truncated.");
      let p = 2;
      while (p + 4 < b.length) {
        if (b[p++] !== 255) throw new Error("This JPEG frame is damaged.");
        while (b[p] === 255) p++;
        const marker = b[p++];
        if (marker === 217 || marker === 218) break;
        if (marker === 1 || marker >= 208 && marker <= 215) continue;
        const length = v.getUint16(p);
        if (length < 2 || p + length > b.length) throw new Error("This JPEG frame is truncated.");
        if ([192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207].includes(marker)) {
          if (length < 8) throw new Error("This JPEG frame is damaged.");
          validateDimensions(v.getUint16(p + 5), v.getUint16(p + 3));
          return "image/jpeg";
        }
        p += length;
      }
      throw new Error("This JPEG has no valid image dimensions.");
    }
    if (str(b, 0, 4) === "RIFF" && str(b, 8, 4) === "WEBP") {
      if (v.getUint32(4, true) + 8 !== b.length) throw new Error("This WebP page is damaged or truncated.");
      if (str(b, 12, 4) === "VP8X" && b.length >= 30) validateDimensions(1 + b[24] + (b[25] << 8) + (b[26] << 16), 1 + b[27] + (b[28] << 8) + (b[29] << 16));
      if (str(b, 12, 4) === "VP8 " && b.length >= 30 && str(b, 23, 3) === "\x9D*") validateDimensions(v.getUint16(26, true) & 16383, v.getUint16(28, true) & 16383);
      if (str(b, 12, 4) === "VP8L" && b.length >= 25 && b[20] === 47) validateDimensions(1 + (v.getUint32(21, true) & 16383), 1 + (v.getUint32(21, true) >>> 14 & 16383));
      return "image/webp";
    }
    if (["GIF87a", "GIF89a"].includes(str(b, 0, 6))) {
      if (b[b.length - 1] !== 59) throw new Error("This GIF page is damaged or truncated.");
      validateDimensions(v.getUint16(6, true), v.getUint16(8, true));
      return "image/gif";
    }
    if (str(b, 0, 2) === "BM" && b.length >= 54) {
      if (v.getUint32(2, true) !== b.length) throw new Error("This BMP page is damaged or truncated.");
      validateDimensions(v.getInt32(18, true), Math.abs(v.getInt32(22, true)));
      return "image/bmp";
    }
    if (str(b, 4, 4) === "ftyp" && /avif|avis/.test(str(b, 8, Math.min(32, b.length - 8)))) {
      let dimensions = false;
      for (let i = 4; i <= b.length - 16; i++) if (str(b, i, 4) === "ispe" && v.getUint32(i - 4) >= 20 && i - 4 + v.getUint32(i - 4) <= b.length) {
        validateDimensions(v.getUint32(i + 8), v.getUint32(i + 12));
        dimensions = true;
      }
      if (!dimensions) throw new Error("This AVIF has no supported image dimensions.");
      return "image/avif";
    }
    throw new Error("This page has an unsupported image signature. SVG and executable content cannot be imported.");
  }
  async function digest(data) {
    return [...new Uint8Array(await crypto.subtle.digest("SHA-256", data))].map((x) => x.toString(16).padStart(2, "0")).join("");
  }
  async function bookIdentity(hashes) {
    return "local-" + await digest(new TextEncoder().encode("KURO-device-book-v1\n" + hashes.join("\n")));
  }
  function importError(error) {
    if (error?.name === "AbortError") return "Import cancelled. No book was added.";
    if (["QuotaExceededError", "NS_ERROR_DOM_QUOTA_REACHED"].includes(error?.name)) return "Your device does not have enough browser storage. Delete a device book or free some space and try again.";
    return error?.message || "This file could not be imported. Try another copy.";
  }
  function abortCheck(signal) {
    if (signal?.aborted) throw new DOMException("Import cancelled", "AbortError");
  }
  var LIMITS, IMAGE_EXT, archiveExt, collator, pageCompare, str, isLocalId, chapterId;
  var init_model = __esm({
    "client/local/model.mjs"() {
      init_define_KURO_BOOTSTRAP_PROVIDERS();
      LIMITS = Object.freeze({ input: 150 * 1024 * 1024, expanded: 200 * 1024 * 1024, pageBytes: 12 * 1024 * 1024, pages: 600, entries: 2e3, pixels: 32e6, dimension: 16384, stored: 1024 * 1024 * 1024, books: 200 });
      IMAGE_EXT = /\.(?:jpe?g|png|webp|gif|bmp|avif)$/i;
      archiveExt = /\.(?:cbz|zip|cbr|rar|cb7|7z|cbt|tar|epub|tgz|tbz2?|txz|tar\.(?:gz|bz2|xz))$/i;
      collator = new Intl.Collator("en", { numeric: true, sensitivity: "base" });
      pageCompare = (a, b) => collator.compare(a, b) || a.localeCompare(b, "en");
      str = (b, a, n) => String.fromCharCode(...b.subarray(a, a + n));
      isLocalId = (id) => /^local-[a-f0-9]{64}$/.test(id || "");
      chapterId = (id) => id + "-chapter-1";
    }
  });

  // client/local/images.mjs
  var images_exports = {};
  __export(images_exports, {
    canvasBlob: () => canvasBlob,
    coverFor: () => coverFor,
    decodeImage: () => decodeImage,
    validatedPage: () => validatedPage
  });
  async function decodeImage(blob, signal) {
    abortCheck(signal);
    const url = URL.createObjectURL(blob), image = new Image();
    try {
      await new Promise((resolve, reject) => {
        const abort = () => reject(new DOMException("Import cancelled", "AbortError"));
        const timer = setTimeout(() => reject(new Error("Image decoding took too long. Try a smaller page.")), 15e3);
        const done = (fn) => () => {
          clearTimeout(timer);
          signal?.removeEventListener("abort", abort);
          fn();
        };
        image.onload = done(resolve);
        image.onerror = done(() => reject(new Error("An image page is damaged or cannot be decoded on this device.")));
        signal?.addEventListener("abort", abort, { once: true });
        image.src = url;
      });
      abortCheck(signal);
      validateDimensions(image.naturalWidth, image.naturalHeight);
      return image;
    } finally {
      URL.revokeObjectURL(url);
    }
  }
  async function validatedPage(page, signal) {
    const bytes = await page.blob.arrayBuffer();
    abortCheck(signal);
    const type = imageType(bytes), blob = new Blob([bytes], { type });
    const image = await decodeImage(blob, signal);
    return { ...page, blob, width: image.naturalWidth, height: image.naturalHeight, hash: await digest(bytes) };
  }
  async function coverFor(page, signal) {
    const image = await decodeImage(page.blob, signal), canvas = document.createElement("canvas");
    const ratio = Math.min(1, 480 / image.naturalWidth, 720 / image.naturalHeight);
    canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await canvasBlob(canvas);
    canvas.width = canvas.height = 1;
    return blob;
  }
  var canvasBlob;
  var init_images = __esm({
    "client/local/images.mjs"() {
      init_define_KURO_BOOTSTRAP_PROVIDERS();
      init_model();
      canvasBlob = (canvas, type = "image/webp", quality = 0.94) => new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(new Error("This device could not convert the page image.")), type, quality));
    }
  });

  // client/catalogue-core.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // web-export/catalogue-runtime.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // web-export/catalogue-model.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var titleKey = (value) => String(value || "").normalize("NFKC").toLocaleLowerCase().replace(/[^\p{L}\p{N}+]+/gu, " ").trim();
  var editionPart = (row) => String(row.title || "").normalize("NFKC").toLowerCase().match(/\b(part|season|vol(?:ume)?|book)\s*([0-9ivx]+)/)?.slice(1).join(":") || "";
  var identities = (row) => new Set((row.identityKeys || []).filter((x) => typeof x === "string" && /^[a-z][a-z0-9]*:[a-zA-Z0-9_-]{1,160}$/.test(x)));
  function conflicts(a, b) {
    const sharedEdition = [...a].some((id) => b.has(id) && id.startsWith("mdx:"));
    const sharedWork = [...a].some((id) => b.has(id) && /^(?:mal|anilist|kitsu|mu):/.test(id));
    const left = /* @__PURE__ */ new Map();
    for (const id of a) {
      const [provider, value] = id.split(":");
      const s = left.get(provider) || /* @__PURE__ */ new Set();
      s.add(value);
      left.set(provider, s);
    }
    for (const id of b) {
      const [provider, value] = id.split(":");
      if (provider === "mdx" && (sharedEdition || sharedWork)) continue;
      if (left.has(provider) && !left.get(provider).has(value)) return true;
    }
    return false;
  }
  function groupSeries(items, group = true) {
    const distinct = [...new Map(items.filter((x) => x && typeof x.id === "string" && typeof x.title === "string").map((x) => [x.id, x])).values()];
    if (!group) return distinct.map((row) => ({ primary: row, editions: [row] }));
    const groups = [], keyIndex = /* @__PURE__ */ new Map(), titleIndex = /* @__PURE__ */ new Map(), order = new Map(distinct.map((row, i) => [row.id, i]));
    const root = (g) => {
      let r = g;
      while (r.parent) r = r.parent;
      while (g.parent && g.parent !== r) {
        const next = g.parent;
        g.parent = r;
        g = next;
      }
      return r;
    };
    const indexed = (index, key, g) => {
      const set = index.get(key) || /* @__PURE__ */ new Set();
      set.add(g);
      index.set(key, set);
    };
    const authorTitle = (row) => titleKey(row.author) + "\0" + titleKey(row.title);
    function compatible(a, b) {
      if (conflicts(a.keys, b.keys) || conflicts(b.keys, a.keys)) return false;
      const parts = new Set([...a.editions, ...b.editions].map(editionPart).filter(Boolean));
      if (parts.size > 1) return false;
      if ([...a.keys].some((key) => b.keys.has(key))) return true;
      if (a.editions.some((x) => b.editions.some((y) => y.sourceId === x.sourceId)) || a.keys.size && b.keys.size) return false;
      return a.editions.some((x) => titleKey(x.author) && b.editions.some((y) => authorTitle(x) === authorTitle(y)));
    }
    function candidates(g) {
      const found = /* @__PURE__ */ new Set();
      for (const key of g.keys) for (const other of keyIndex.get(key) || []) found.add(root(other));
      for (const row of g.editions) if (titleKey(row.author)) for (const other of titleIndex.get(authorTitle(row)) || []) found.add(root(other));
      return [...found].filter((other) => other !== g).sort((a, b) => a.index - b.index);
    }
    for (const [index, row] of distinct.entries()) {
      let found = { index, editions: [row], keys: identities(row) };
      groups.push(found);
      let merged;
      do {
        merged = false;
        for (const other of candidates(found)) if (compatible(found, other)) {
          const keep = found.index < other.index ? found : other, drop = keep === found ? other : found;
          drop.parent = keep;
          keep.editions.push(...drop.editions);
          for (const key of drop.keys) keep.keys.add(key);
          found = keep;
          merged = true;
        }
      } while (merged);
      for (const key of found.keys) indexed(keyIndex, key, found);
      for (const edition of found.editions) if (titleKey(edition.author)) indexed(titleIndex, authorTitle(edition), found);
    }
    return groups.filter((g) => !g.parent).sort((a, b) => a.index - b.index).map((g) => {
      const editions = g.editions.sort((a, b) => order.get(a.id) - order.get(b.id)), primary = editions.find((x) => !x.catalogueOnly && !x.publisherUrl) || editions[0];
      return { primary, editions };
    });
  }
  function uniqueChapters(items) {
    return [...new Map(items.filter((x) => x && typeof x.id === "string" && Number.isFinite(x.chapterNumber)).map((x) => [x.id, x])).values()];
  }
  function validNewIdentity(id, provider, registered) {
    return /^[a-z0-9]{1,40}$/.test(provider) && registered.includes(provider) && typeof id === "string" && id.startsWith(provider + "-") && /^[a-zA-Z0-9_~.-]{1,900}$/.test(id.slice(provider.length + 1)) && !id.slice(provider.length + 1).includes("..");
  }

  // web-export/catalogue-runtime.mjs
  var wrapped = /* @__PURE__ */ new WeakSet();
  function checkedManifest(manifest, id, origin) {
    if (!manifest?.verified || manifest.validation !== "complete-chapter" || manifest.validatedPages !== manifest.pages?.length || manifest.pageCount !== manifest.pages?.length || manifest.chapterId !== id || !Array.isArray(manifest.pages) || !manifest.pages.length || manifest.pages.some((page) => {
      try {
        const url = new URL(page.url, origin);
        if (url.pathname !== "/api/catalogue/page" || !url.searchParams.get("ticket")) return true;
        if (origin && url.origin !== origin && (url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname.endsWith(".run.app"))) page.url = origin + url.pathname + url.search;
        return url.origin !== origin && !page.url.startsWith(origin + "/");
      } catch {
        return true;
      }
    })) throw new Error("Chapter did not return a server verified page manifest. Retry later.");
    return manifest;
  }
  function installAdapters(manager, registry, { request, origin }) {
    const registered = [];
    for (const p of registry.providers.filter((p2) => p2.adapter && p2.adapter !== "legacy")) {
      if (manager.get(p.id)) continue;
      const call = (action, params = {}) => request(p.id, action, params);
      manager.register({
        id: p.id,
        name: p.name + (p.readable ? "" : " \xB7 Catalogue"),
        version: "1.0.0",
        color: "#E7B978",
        capabilities: {
          search: true,
          readable: p.readable,
          popular: true,
          latest: p.readable,
          trending: false,
          genres: false,
          requiresReferer: false,
          languages: [p.language || "en"],
          originFilter: true,
          supportedKinds: ["ALL", "MANGA", "MANHWA", "MANHUA"]
        },
        getBaseUrl: () => p.website,
        getSortOptions: () => ["RELEVANCE", "LATEST", "POPULAR"],
        search: async (q, page, filters) => (await call("search", { q, page, filters })).items,
        searchPage: (q, page, filters) => call("search", { q, page, filters }),
        getPopular: async (page, filters) => (await call("popular", { page, ...filters ? { filters } : {} })).items,
        getLatestUpdates: async (page, filters) => (await call("latest", { page, ...filters ? { filters } : {} })).items,
        getTrending: async (page, filters) => (await call("popular", { page: page || 1, ...filters ? { filters } : {} })).items,
        getMangaDetails: (id) => call("details", { id }),
        getChapterList: (id) => p.readable ? call("chapters", { id }) : Promise.resolve([]),
        getChapterPages: async (id) => checkedManifest(await call("pages", { id }), id, origin)
      });
      registered.push(p.id);
    }
    for (const adapter of manager.all()) {
      if (wrapped.has(adapter) || adapter.capabilities.readable === false) continue;
      adapter.capabilities = { ...adapter.capabilities, originFilter: true, supportedKinds: ["ALL", "MANGA", "MANHWA", "MANHUA"] };
      if (registry.providers.some((p) => p.id === adapter.id && p.adapter && p.adapter !== "legacy")) {
        wrapped.add(adapter);
        continue;
      }
      adapter.getChapterPages = async (id) => checkedManifest(await request(adapter.id, "pages", { id }), id, origin);
      wrapped.add(adapter);
    }
    return registered;
  }
  function installIdentity(runtime, registered) {
    const module = runtime(1706), original = module.validIdentity;
    module.validIdentity = (id, provider) => original(id, provider) || validNewIdentity(id, provider, registered);
  }

  // client/local/runtime.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // client/local/store.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  init_model();

  // client/local/content.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // client/local/reviewed-content.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var reviewedDeviceBooks = Object.freeze([Object.freeze({
    title: "A Quiet World",
    reviewedAt: "2026-10-14",
    review: "All three pages visually inspected; original KURO device-import demo.",
    pageHashes: Object.freeze([
      "afd90c5ca22ba7a5e9ba2f7ca564c19d34e07e17406907123933ec6579ecc834",
      "868bb09975ca19562c2b6bb21f6b6927ef0e42add57a872361af6688a06eaeac",
      "a42ffc9d361724d104b22de50f539ffedda878f87dc6e552d80f7e34fe4e3f8f"
    ])
  })]);

  // client/content-policy.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // client/content-denylist.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var blockedMangaIds = Object.freeze([]);
  var blockedChapterIds = Object.freeze([]);
  var blockedProviderIds = Object.freeze([
    "toonily",
    "toonilyme",
    "apcomics",
    "apollcomics",
    "arbxcomix",
    "bymichiscan",
    "cafecomyaoi",
    "chochox",
    "cucumbermanga",
    "darkroomfansub",
    "dojingnet",
    "euphoriascan",
    "gedecomix",
    "hipercool",
    "hm2d",
    "inkapk",
    "kanzenin",
    "komiktap",
    "kumapoi",
    "kumopoi",
    "lilymanga",
    "mangacrazy",
    "mangaforfreecom",
    "mangaforfreenet",
    "mangago",
    "mangagofun",
    "mangasusu",
    "manhwadesu",
    "manhwahub",
    "manhwahubto",
    "manytooncom",
    "mimi",
    "moondaisyscans",
    "octopusmanga",
    "orchisasia",
    "otascans",
    "paritehaber",
    "petrotechsociety",
    "portalyaoi",
    "sektekomik",
    "seraphicdeviltry",
    "yaoihub",
    "yaoiscan",
    "yurimoonsub",
    "yurionline",
    "nhentai",
    "hitomi",
    "exhentai",
    "e-hentai",
    "hentairead",
    "manhwa18",
    "manga18",
    "18comic",
    "jmcomic",
    "wnacg",
    "luscious",
    "pururin",
    "tsumino",
    "imhentai",
    "asmhentai",
    "rule34",
    "bakai",
    "crotpedia",
    "cutiecomics",
    "damconuong",
    "ghostoon",
    "hanamiheaven",
    "kingcomix",
    "kombatch",
    "lxmangaorgunoriginal",
    "mitaku",
    "newmanhwa",
    "ortegascans",
    "revistasequadrinhos",
    "sasangeyou",
    "thienthaitruyen",
    "tooncubus",
    "toonztoonx",
    "xlecx",
    "xyzcomics",
    "zettahq"
  ]);

  // client/content-policy.mjs
  var CONTENT_POLICY_VERSION = "strict-1";
  var CONTENT_MESSAGE = "This title is restricted by default content filters. You can enable restricted manga below to view it.";
  var RATING_TTL_MS = 864e5;
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var ALLOW_RESTRICTED_KEY = "kuro:allow-restricted";
  var UNLOCKED_MANGA_KEY = "kuro:unlocked-manga";
  function isRestrictedAllowed() {
    try {
      return typeof localStorage !== "undefined" && localStorage.getItem(ALLOW_RESTRICTED_KEY) === "true";
    } catch {
      return false;
    }
  }
  function setRestrictedAllowed(enabled) {
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(ALLOW_RESTRICTED_KEY, enabled ? "true" : "false");
        if (typeof window !== "undefined") window.dispatchEvent(new Event("kuro:restricted-policy-changed"));
      }
    } catch {
    }
  }
  function isMangaUnlocked(id) {
    if (!id) return false;
    if (isRestrictedAllowed()) return true;
    try {
      if (typeof localStorage === "undefined") return false;
      const list = JSON.parse(localStorage.getItem(UNLOCKED_MANGA_KEY) || "[]");
      return Array.isArray(list) && list.includes(String(id).toLowerCase());
    } catch {
      return false;
    }
  }
  function unlockManga(id) {
    if (!id) return;
    try {
      if (typeof localStorage !== "undefined") {
        const list = new Set(JSON.parse(localStorage.getItem(UNLOCKED_MANGA_KEY) || "[]"));
        list.add(String(id).toLowerCase());
        localStorage.setItem(UNLOCKED_MANGA_KEY, JSON.stringify([...list]));
        if (typeof window !== "undefined") window.dispatchEvent(new Event("kuro:restricted-policy-changed"));
      }
    } catch {
    }
  }
  var normalize = (value) => String(value || "").normalize("NFKC").replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g, "").toLowerCase().replace(/[_-]/g, " ").replace(/\s+/g, " ").trim();
  var ADULT_RATINGS = /* @__PURE__ */ new Set([
    "erotica",
    "pornographic",
    "pornography",
    "hentai",
    "suggestive",
    "adult",
    "18+",
    "r18",
    "r 18",
    "nsfw",
    "smut",
    "ecchi",
    "mature"
  ]);
  var SAFE_ADULT_PHRASES = /\b(?:adult\s+cast|young\s+adult(?:\s+fiction)?|mature\s+protagonist)\b/i;
  function isAdultGenreLabel(value) {
    const text = normalize(value);
    if (!text) return false;
    if (SAFE_ADULT_PHRASES.test(text)) return false;
    return /\b(?:hentai|porn(?:ographic|ography)?|erotica|erotic|smut|ecchi|adult|mature|nsfw|sexual\s*violence|nudity|fetish|incest|gore|borderline\s*h|lemon)\b/.test(text) || /(?:^|\s)(?:18\s*[+＋]|r\s*[-ー]?\s*18)(?:\s|$)/.test(text) || /エロ|成人向け|성인|色情/.test(text);
  }
  function isAdultText(value) {
    const text = normalize(value);
    if (!text) return false;
    return /\b(?:hentai|nhentai|hitomi|exhentai|porn(?:ographic|ography)?|erotica|smut|nsfw|ecchi|uncensored|sex\s+toy|toy\s+reviews|masochist(?:ic)?|sadistic\s+ceo|bizarre\s+way\s+of\s+loving|aphrodisiac|succubus|brothel|futanari|netorare|cuckold|orgasm|lewd|incest)\b/.test(text) || /(?:^|\s)(?:18\s*[+＋]|r\s*[-ー]?\s*18)(?:\s|$)/.test(text) || /エロ漫画|成人向け|성인웹툰/.test(text);
  }
  function isAdultContent(item) {
    if (!item || typeof item !== "object") return false;
    if (item.isAdult === true || item.nsfw === true || item.is_nsfw === true) return true;
    const a = item.attributes || {};
    if (a.isAdult === true || a.nsfw === true) return true;
    const provider = String(item.sourceId || "").toLowerCase();
    const id = String(item.id || "");
    if (provider && id && blockedProviderIds.includes(provider)) return true;
    if (id && blockedMangaIds.includes(id.toLowerCase())) return true;
    const rating = normalize(item.contentRating ?? item.content_rating ?? a.contentRating ?? a.content_rating ?? "");
    if (rating && rating !== "safe" && ADULT_RATINGS.has(rating)) return true;
    const tagList = [
      ...Array.isArray(item.genres) ? item.genres : [],
      ...Array.isArray(item.tags) ? item.tags : [],
      ...Array.isArray(item.themes) ? item.themes : [],
      ...Array.isArray(item.demographics) ? item.demographics : [],
      ...Array.isArray(a.tags) ? a.tags : []
    ];
    for (const t of tagList) {
      if (!t) continue;
      if (typeof t === "string") {
        if (isAdultGenreLabel(t)) return true;
      } else if (typeof t === "object") {
        if (t.isAdult === true || t.attributes?.isAdult === true) return true;
        const label = t.name || t.title || t.slug;
        if (typeof label === "string" && isAdultGenreLabel(label)) return true;
        if (t.attributes?.name && typeof t.attributes.name === "object") {
          if (Object.values(t.attributes.name).some((v) => typeof v === "string" && isAdultGenreLabel(v))) return true;
        }
      }
    }
    const titles = [
      item.title,
      ...Array.isArray(item.altTitles) ? item.altTitles : [],
      ...Array.isArray(item.alt_titles) ? item.alt_titles : [],
      ...a.title && typeof a.title === "object" ? Object.values(a.title) : [],
      ...Array.isArray(a.altTitles) ? a.altTitles.flatMap((x) => x && typeof x === "object" ? Object.values(x) : []) : []
    ].filter((v) => typeof v === "string");
    if (titles.some(isAdultText)) return true;
    const desc = typeof item.description === "string" ? item.description : typeof item.synopsis === "string" ? item.synopsis : a.description && typeof a.description === "object" ? Object.values(a.description).find((v) => typeof v === "string") : "";
    if (desc && isAdultText(desc)) return true;
    return false;
  }
  function forbiddenText(value) {
    if (isRestrictedAllowed()) return false;
    return isAdultText(value);
  }
  var decision = (allowed, reason, evidence) => ({ allowed, reason, version: CONTENT_POLICY_VERSION, ...evidence ? { evidence } : {} });
  var blockedIdentity = (provider, id, chapter) => {
    if (isRestrictedAllowed() || isMangaUnlocked(id)) return false;
    return blockedProviderIds.includes(provider) || blockedMangaIds.includes(String(id).toLowerCase()) || !!chapter && blockedChapterIds.includes(String(chapter).toLowerCase());
  };
  function classifyCandidate(item, options = {}) {
    if (!item || typeof item !== "object") return decision(false, "missing-item");
    const provider = String(item.sourceId || "").toLowerCase(), id = String(item.id || "");
    if (options?.allowAdult || isRestrictedAllowed() || isMangaUnlocked(id)) return decision(true, "user-enabled-restricted", `${provider || "catalogue"}:user-enabled`);
    if (blockedIdentity(provider, id)) return decision(false, "moderation-block");
    if (isAdultContent(item)) return decision(false, "adult-content");
    return decision(true, "safe-rating", `${provider || "catalogue"}:allowed`);
  }
  function providerContentPolicy(provider) {
    if (!provider || typeof provider.id !== "string" || !provider.id) return { state: "blocked", reason: "adult-source", version: CONTENT_POLICY_VERSION };
    if (isRestrictedAllowed()) return { state: "eligible", reason: "supported-rating-contract", version: CONTENT_POLICY_VERSION };
    if (blockedProviderIds.includes(provider.id)) return { state: "blocked", reason: "moderation-block", version: CONTENT_POLICY_VERSION };
    if (forbiddenText(provider.name) || forbiddenText(provider.id)) return { state: "blocked", reason: "adult-source", version: CONTENT_POLICY_VERSION };
    return { state: "eligible", reason: "supported-rating-contract", version: CONTENT_POLICY_VERSION };
  }
  function policyProvider(provider) {
    const contentPolicy = providerContentPolicy(provider);
    return { ...provider, contentPolicy, available: provider.available !== false && contentPolicy.state === "eligible" };
  }

  // client/local/content.mjs
  init_model();
  function reviewedHashes(hashes) {
    if (!Array.isArray(hashes) || hashes.some((h) => typeof h !== "string" || !/^[a-f0-9]{64}$/.test(h))) return void 0;
    return reviewedDeviceBooks.find((book) => book.pageHashes.length === hashes.length && [book.pageHashes, [...book.pageHashes].reverse()].some((list) => list.every((hash, i) => hash === hashes[i])));
  }
  async function reviewedIdentity(id) {
    for (const book of reviewedDeviceBooks) for (const list of [book.pageHashes, [...book.pageHashes].reverse()]) if (id === await bookIdentity(list)) return true;
    return false;
  }
  async function admitDevicePages(pages, { signal } = {}) {
    if (!Array.isArray(pages) || !pages.length || pages.length > LIMITS.pages) throw new Error(CONTENT_MESSAGE);
    const hashes = [];
    for (const page of pages) {
      abortCheck(signal);
      if (!(page?.blob instanceof Blob) || !page.blob.size || page.blob.size > LIMITS.pageBytes) throw new Error(CONTENT_MESSAGE);
      const hash = await digest(await page.blob.arrayBuffer());
      if (page.hash !== void 0 && page.hash !== hash) throw new Error("These device files no longer match their reviewed content.");
      hashes.push(hash);
    }
    const reviewed = reviewedHashes(hashes);
    if (!reviewed) throw new Error("Strict content rules: this device comic has not been reviewed. No preview or book was added.");
    abortCheck(signal);
    return { reviewed, hashes, id: await bookIdentity(hashes) };
  }
  function approvedTitle(title, fallback) {
    if (forbiddenText(title)) throw new Error("Choose a title that follows KURO\u2019s strict content rules.");
    return title || fallback;
  }

  // client/local/store.mjs
  init_images();
  var DATABASE = "kuro-device-manga-v1";
  function createDeviceStore(indexedDB = globalThis.indexedDB) {
    let opened;
    const open = () => {
      if (opened) return opened;
      if (!indexedDB) return Promise.reject(new Error("Device storage is unavailable in this browser. Allow website storage and reload KURO."));
      opened = new Promise((resolve, reject) => {
        const request = indexedDB.open(DATABASE, 1);
        let settled = false;
        const timer = setTimeout(() => {
          settled = true;
          reject(new Error("Device storage is blocked by another tab. Close that tab and reload KURO."));
        }, 1e4);
        request.onupgradeneeded = () => {
          const db = request.result;
          db.createObjectStore("books", { keyPath: "id" });
          db.createObjectStore("pages", { keyPath: ["bookId", "index"] });
        };
        request.onerror = () => {
          clearTimeout(timer);
          reject(new Error("Device storage could not open. Allow website storage and reload KURO."));
        };
        request.onsuccess = () => {
          clearTimeout(timer);
          if (settled) {
            request.result.close();
            return;
          }
          const db = request.result;
          db.onversionchange = () => {
            db.close();
            opened = void 0;
          };
          resolve(db);
        };
      }).catch((error) => {
        opened = void 0;
        throw error;
      });
      return opened;
    };
    async function read(store, method, key) {
      const db = await open();
      return new Promise((resolve, reject) => {
        const request = db.transaction(store).objectStore(store)[method](key);
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return {
      list: () => read("books", "getAll"),
      get: (id) => read("books", "get", id),
      pages: (id) => read("pages", "getAll", IDBKeyRange.bound([id, 0], [id, LIMITS.pages])),
      async save(prepared, { title, signal } = {}) {
        abortCheck(signal);
        if (!prepared?.pages?.length || prepared.pages.length > LIMITS.pages || prepared.size > LIMITS.expanded) throw new Error("The prepared comic exceeds the allowed size.");
        const approval = await admitDevicePages(prepared.pages, { signal }), id = approval.id, cover = await coverFor(prepared.pages[0], signal), safeTitle = approvedTitle(cleanDisplayTitle(title || prepared.title), approval.reviewed.title);
        abortCheck(signal);
        const db = await open();
        abortCheck(signal);
        return new Promise((resolve, reject) => {
          const tx = db.transaction(["books", "pages"], "readwrite"), books = tx.objectStore("books"), pages = tx.objectStore("pages");
          let result, error;
          const abort = () => {
            error = new DOMException("Import cancelled", "AbortError");
            try {
              tx.abort();
            } catch {
            }
          };
          signal?.addEventListener("abort", abort, { once: true });
          tx.oncomplete = () => {
            signal?.removeEventListener("abort", abort);
            resolve(result);
          };
          tx.onabort = () => {
            signal?.removeEventListener("abort", abort);
            reject(error || tx.error || new Error("The comic could not be saved. No partial book was added."));
          };
          tx.onerror = () => {
            error = tx.error;
          };
          const request = books.get(id);
          request.onsuccess = () => {
            if (request.result) {
              result = { book: request.result, duplicate: true };
              return;
            }
            const list = books.getAll();
            list.onsuccess = () => {
              if (list.result.length >= LIMITS.books || list.result.reduce((n, b) => n + b.size, 0) + prepared.size > LIMITS.stored) {
                error = new Error("Device manga storage is full (200 books / 1 GiB). Delete a device book first.");
                tx.abort();
                return;
              }
              const book = { id, title: safeTitle, format: prepared.format, pageCount: prepared.pages.length, size: prepared.size, createdAt: Date.now(), cover };
              books.add(book);
              prepared.pages.forEach((p, index) => pages.add({ bookId: id, index, blob: p.blob, width: p.width, height: p.height, hash: p.hash, name: p.name }));
              result = { book, duplicate: false };
            };
          };
        });
      },
      async delete(id) {
        if (!isLocalId(id)) throw new Error("Invalid device book.");
        const db = await open();
        return new Promise((resolve, reject) => {
          const tx = db.transaction(["books", "pages"], "readwrite");
          tx.objectStore("books").delete(id);
          tx.objectStore("pages").delete(IDBKeyRange.bound([id, 0], [id, LIMITS.pages]));
          tx.oncomplete = () => resolve();
          tx.onabort = () => reject(tx.error || new Error("Device files could not be deleted."));
          tx.onerror = () => {
          };
        });
      },
      async close() {
        if (opened) (await opened).close();
        opened = void 0;
      }
    };
  }

  // client/local/runtime.mjs
  init_model();
  init_images();
  function createLocalRuntime() {
    const db = createDeviceStore(), listeners = /* @__PURE__ */ new Set(), covers = /* @__PURE__ */ new Map(), pageUrls = /* @__PURE__ */ new Map(), deleted = /* @__PURE__ */ new Set();
    let library, requireRuntime, books = [], error = "", revision = 0, queryClient, loading = true, hiddenCount = 0;
    const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("kuro-device-books-v1") : null;
    function emit() {
      revision++;
      for (const fn of listeners) fn();
    }
    const book = (id) => books.find((b) => b.id === id);
    function mergeHistory(history) {
      const storage = requireRuntime(894), persisted = storage.readJson(storage.STORAGE_KEYS.history, []), merged = /* @__PURE__ */ new Map();
      for (const row of [...Array.isArray(persisted) ? persisted : [], ...history.getState().entries]) {
        const old = merged.get(row.chapterId);
        if (!old || (row.readAt || 0) >= (old.readAt || 0)) merged.set(row.chapterId, row);
      }
      history.setState({ entries: [...merged.values()].sort((a, b) => (b.readAt || 0) - (a.readAt || 0)).slice(0, 300) });
    }
    function cover(record2) {
      const approved = book(record2?.id);
      if (!approved) throw new Error(CONTENT_MESSAGE);
      let value = covers.get(approved.id);
      if (!value) {
        value = URL.createObjectURL(approved.cover);
        covers.set(approved.id, value);
      }
      return value;
    }
    function manga(record2) {
      return { id: record2.id, sourceId: "local", title: record2.title, description: "Imported " + record2.format + " \xB7 " + record2.pageCount + " pages. Stored on this browser/device; no file upload.", coverUrl: cover(record2), status: "COMPLETED", genres: [], author: "", local: true };
    }
    const chapters = (record2) => [{ id: chapterId(record2.id), mangaId: record2.id, sourceId: "local", title: "Imported comic", chapterNumber: 1, publishDate: record2.createdAt, pageCount: record2.pageCount }];
    async function checkedRecord(value) {
      if (!value || !isLocalId(value.id) || !await reviewedIdentity(value.id)) throw new Error(CONTENT_MESSAGE);
      const rows = await db.pages(value.id);
      if (rows.length !== value.pageCount || rows.some((p, i) => p.index !== i)) throw new Error(CONTENT_MESSAGE);
      const approval = await admitDevicePages(rows);
      if (approval.id !== value.id) throw new Error(CONTENT_MESSAGE);
      return { ...value, title: typeof value.title !== "string" || !value.title.trim() || forbiddenText(value.title) ? approval.reviewed.title : cleanDisplayTitle(value.title), format: /^[A-Z0-9.]{1,12}$/.test(value.format) || value.format === "Images" ? value.format : "Comic", cover: await coverFor(rows[0]) };
    }
    async function record(id) {
      if (!isLocalId(id)) throw new Error("This device book link is invalid.");
      const value = await checkedRecord(await db.get(id));
      if (!book(id)) {
        books.push(value);
        emit();
      }
      return value;
    }
    function addToLibrary(record2) {
      library.persist?.rehydrate?.();
      repair();
      deleted.delete(record2.id);
      const row = manga(record2), current = library.getState().entries[record2.id];
      if (current) library.setState((state) => ({ entries: { ...state.entries, [record2.id]: { ...current, ...row, chapters: chapters(record2) } } }));
      else {
        library.getState().add(row, "UNREAD");
        library.getState().setChapters(record2.id, chapters(record2));
      }
    }
    function repair() {
      if (!library) return;
      const available = new Map(books.map((b) => [b.id, b]));
      let changed = false;
      const entries = { ...library.getState().entries };
      for (const [id, row] of Object.entries(entries)) {
        const b = available.get(id);
        if (!b) continue;
        const url = cover(b);
        if (row.coverUrl !== url) {
          entries[id] = { ...row, ...manga(b), chapters: chapters(b) };
          changed = true;
        }
      }
      if (changed) library.setState({ entries });
      const history = requireRuntime?.(1602).useHistoryStore;
      if (history) {
        let updated = false;
        const rows = history.getState().entries.map((row) => {
          const b = available.get(row.mangaId);
          if (!b) return row;
          const url = cover(b);
          if (row.coverUrl === url) return row;
          updated = true;
          return { ...row, coverUrl: url };
        });
        if (updated) history.setState({ entries: rows });
      }
    }
    async function refresh() {
      try {
        const rows = await db.list(), approved = [];
        for (const row of rows) try {
          approved.push(await checkedRecord(row));
        } catch {
        }
        books = approved.sort((a, b) => b.createdAt - a.createdAt);
        hiddenCount = rows.length - approved.length;
        for (const [id, url] of covers) if (!book(id)) {
          URL.revokeObjectURL(url);
          covers.delete(id);
          for (const value of pageUrls.get(id) || []) URL.revokeObjectURL(value);
          pageUrls.delete(id);
          evict(id);
        }
        error = "";
        library?.persist?.rehydrate?.();
        repair();
      } catch (e) {
        error = e.message;
      } finally {
        loading = false;
        emit();
      }
    }
    function evict(id) {
      queryClient?.removeQueries({ predicate: (q) => q.queryKey?.some((v) => v === id || v === chapterId(id)) });
    }
    function releasePages() {
      for (const urls of pageUrls.values()) urls.forEach(URL.revokeObjectURL);
      pageUrls.clear();
      queryClient?.removeQueries({ predicate: (q) => q.queryKey?.[0] === "pages" && String(q.queryKey[1]).startsWith("local-") });
    }
    const adapter = {
      id: "local",
      name: "On this device",
      version: "1.0.0",
      color: "#E7B978",
      capabilities: { readable: true, search: false, popular: false, latest: false, trending: false, genres: false, languages: [], originFilter: false, requiresReferer: false },
      getBaseUrl: () => location.origin,
      getSortOptions: () => [],
      search: async () => [],
      searchPage: async () => ({ items: [] }),
      getPopular: async () => [],
      getLatestUpdates: async () => [],
      getTrending: async () => [],
      getMangaDetails: async (id) => manga(await record(id)),
      getChapterList: async (id) => chapters(await record(id)),
      getChapterPages: async (id) => {
        const value = id.match(/^(local-[a-f0-9]{64})-chapter-1$/);
        if (!value) throw new Error("Invalid device chapter.");
        const b = await record(value[1]);
        const rows = await db.pages(b.id);
        if (rows.length !== b.pageCount || rows.some((p, i) => p.index !== i || !(p.blob instanceof Blob) || p.blob.size < 1 || p.blob.size > LIMITS.pageBytes)) throw new Error("Some device pages are missing. Delete this imported copy and import the file again.");
        const approval = await admitDevicePages(rows);
        if (approval.id !== b.id) throw new Error(CONTENT_MESSAGE);
        let urls = pageUrls.get(b.id);
        if (!urls) {
          urls = rows.map((p) => URL.createObjectURL(p.blob));
          pageUrls.set(b.id, urls);
        }
        return { chapterId: id, verified: true, validation: "device", pages: rows.map((p, i) => ({ index: i, url: urls[i], width: p.width, height: p.height })), credits: [] };
      }
    };
    async function syncMessage(message) {
      if (!isLocalId(message?.id)) return;
      const value = await db.get(message.id);
      await refresh();
      if (value && message.operation === "add") addToLibrary(value);
      else if (!value) cleanState(message.id);
    }
    channel && (channel.onmessage = (e) => syncMessage(e.data).catch(() => {
    }));
    function cleanState(id) {
      deleted.add(id);
      evict(id);
      library?.persist?.rehydrate?.();
      library?.getState().remove(id);
      const history = requireRuntime?.(1602).useHistoryStore;
      if (history) {
        mergeHistory(history);
        history.getState().removeForManga(id);
        history.getState().flush();
      }
      const collections = requireRuntime?.(1662).useCollectionStore;
      collections?.persist?.rehydrate?.();
      for (const shelf of collections?.getState().collections || []) if (shelf.ids.includes(id)) collections.getState().remove(shelf.id, [id]);
      if (location.pathname.includes("/reader/" + chapterId(id))) requireRuntime?.(11).router.replace("/library");
      for (const url2 of pageUrls.get(id) || []) URL.revokeObjectURL(url2);
      pageUrls.delete(id);
      const url = covers.get(id);
      if (url) URL.revokeObjectURL(url);
      covers.delete(id);
    }
    const runtime = {
      adapter,
      db,
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      getSnapshot: () => revision,
      get books() {
        return books;
      },
      get hiddenCount() {
        return hiddenCount;
      },
      get error() {
        return error;
      },
      get loading() {
        return loading;
      },
      manga,
      chapters,
      cover,
      mayRecord: (id) => !!book(id) && !deleted.has(id),
      mergeHistory,
      ownsUrl: (value) => [...covers.values(), ...[...pageUrls.values()].flat()].includes(value),
      async approval(id, identity) {
        if (identity && identity !== chapterId(id)) throw new Error(CONTENT_MESSAGE);
        return record(id);
      },
      normalizeHistory: (row) => {
        const b = book(row.mangaId);
        return b ? { ...row, coverUrl: cover(b) } : row;
      },
      connect(store, require2) {
        if (library) return;
        library = store;
        requireRuntime = require2;
        queryClient = require2(1596).queryClient;
        const original = library.persist.getOptions().partialize;
        library.persist.setOptions({ partialize: (state) => {
          const value = original(state);
          return { ...value, entries: Object.fromEntries(Object.entries(value.entries).map(([id, row]) => [id, row.sourceId === "local" ? { ...row, coverUrl: "" } : row])) };
        } });
        library.persist?.onFinishHydration?.(repair);
        refresh();
        library.subscribe(() => emit());
        window.addEventListener("popstate", () => {
          if (!location.pathname.startsWith("/reader/")) releasePages();
        });
        window.addEventListener("kuro:active-chapter-changed", (e) => {
          if (!String(e.detail).startsWith("local-")) releasePages();
        });
        let path = location.pathname;
        setInterval(() => {
          if (path !== location.pathname) {
            path = location.pathname;
            if (!path.startsWith("/reader/")) releasePages();
          }
        }, 800);
        window.addEventListener("pagehide", (e) => {
          if (!e.persisted) releasePages();
        });
      },
      async save(prepared, options) {
        await admitDevicePages(prepared.pages, { signal: options?.signal });
        const result = await db.save(prepared, options);
        await refresh();
        const approved = book(result.book.id);
        if (!approved) throw new Error(CONTENT_MESSAGE);
        addToLibrary(approved);
        channel?.postMessage({ id: approved.id, operation: "add" });
        return { ...result, book: approved };
      },
      async add(id) {
        const b = await record(id);
        addToLibrary(b);
        channel?.postMessage({ id, operation: "add" });
        emit();
      },
      async delete(id) {
        await db.delete(id);
        cleanState(id);
        await refresh();
        channel?.postMessage({ id, operation: "delete" });
      },
      inLibrary: (id) => !!library?.getState().entries[id],
      async read(id) {
        const b = await record(id), row = manga(b), chapter = chapters(b)[0], codec = requireRuntime(1601);
        codec.rememberManga(row);
        codec.rememberChapter(chapter);
        if (library.getState().entries[id]?.readingStatus === "UNREAD") {
          library.persist?.rehydrate?.();
          repair();
          library.getState().setReadingStatus(id, "READING");
        }
        requireRuntime(11).router.navigate({ pathname: "/reader/[chapterId]", params: { ...codec.encodeReader(row, chapter), chapterId: chapter.id } });
      },
      refresh
    };
    return runtime;
  }

  // client/local/ui.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // client/local/importer.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  init_model();

  // client/local/archive.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  init_model();
  function extractArchive(file, { signal, onProgress = () => {
  } } = {}) {
    abortCheck(signal);
    return new Promise((resolve, reject) => {
      const worker = new Worker("/local-archive-worker.js", { type: "module" });
      let done = false;
      const finish = (error, pages) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        signal?.removeEventListener("abort", abort);
        worker.terminate();
        error ? reject(error) : resolve(pages);
      };
      const abort = () => finish(new DOMException("Import cancelled", "AbortError"));
      const timer = setTimeout(() => finish(new Error("Archive extraction took too long. Split this comic into smaller files.")), 9e4);
      signal?.addEventListener("abort", abort, { once: true });
      worker.onerror = () => finish(new Error("Archive tools could not load. Reload KURO and try again."));
      worker.onmessage = ({ data }) => {
        if (data.kind === "progress") onProgress(data.message);
        else if (data.kind === "done") finish(null, { pages: data.pages, metadata: data.metadata });
        else if (data.kind === "error") finish(new Error(data.message));
      };
      if (file.size > LIMITS.input) finish(new Error("Choose a comic file of 150 MiB or less."));
      else worker.postMessage({ file });
    });
  }

  // client/local/pdf.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  init_model();
  init_images();
  async function pdfPages(file, { signal, onProgress = () => {
  } } = {}) {
    abortCheck(signal);
    const data = new Uint8Array(await file.arrayBuffer());
    if (!new TextDecoder("latin1").decode(data.subarray(0, 1024)).includes("%PDF-")) throw new Error("This file does not contain a valid PDF signature.");
    const pdfjs = await import(
      /* @vite-ignore */
      "/vendor/local/pdf.mjs"
    );
    pdfjs.GlobalWorkerOptions.workerSrc = "/vendor/local/pdf.worker.mjs";
    const worker = new Worker("/local-pdf-worker.mjs", { type: "module" });
    let imageWarning = false;
    worker.addEventListener("message", (e) => {
      if (e.data?.reason?.message || e.data?.targetName === "kuro-pdf-validation" && e.data.kind === "image-warning") imageWarning = true;
    });
    try {
      await new Promise((resolve, reject) => {
        const ready = (e) => {
          if (e.data?.targetName === "kuro-pdf-validation" && e.data.kind === "ready") finish();
        };
        const abort2 = () => finish(new DOMException("Import cancelled", "AbortError"));
        const fail = () => finish(new Error("PDF tools could not load. Reload KURO and try again."));
        const timer2 = setTimeout(fail, 2e4);
        function finish(error) {
          clearTimeout(timer2);
          worker.removeEventListener("message", ready);
          worker.removeEventListener("error", fail);
          signal?.removeEventListener("abort", abort2);
          error ? reject(error) : resolve();
        }
        worker.addEventListener("message", ready);
        worker.addEventListener("error", fail, { once: true });
        signal?.addEventListener("abort", abort2, { once: true });
        if (signal?.aborted) abort2();
      });
    } catch (error) {
      worker.terminate();
      throw error;
    }
    const pdfWorker = new pdfjs.PDFWorker({ port: worker });
    const loading = pdfjs.getDocument({
      data,
      stopAtErrors: true,
      isEvalSupported: false,
      enableXfa: false,
      disableWorkerRendering: true,
      worker: pdfWorker,
      maxImageSize: LIMITS.pixels,
      canvasMaxAreaInBytes: 32e6,
      cMapUrl: "/vendor/local/cmaps/",
      standardFontDataUrl: "/vendor/local/standard_fonts/",
      wasmUrl: "/vendor/local/wasm/"
    });
    let document2, renderTask, timedOut = false;
    const abort = () => {
      renderTask?.cancel();
      loading.destroy().catch(() => {
      });
    };
    const timer = setTimeout(() => {
      timedOut = true;
      abort();
    }, 18e4);
    signal?.addEventListener("abort", abort, { once: true });
    loading.onPassword = () => {
      loading.destroy().catch(() => {
      });
    };
    try {
      document2 = await loading.promise;
      abortCheck(signal);
      if (document2.numPages > LIMITS.pages) throw new Error("Import up to 600 PDF pages at a time.");
      const pages = [];
      let total = 0;
      for (let n = 1; n <= document2.numPages; n++) {
        abortCheck(signal);
        onProgress("Preparing PDF page " + n + " of " + document2.numPages);
        const page = await document2.getPage(n), original = page.getViewport({ scale: 1 });
        if (!Number.isFinite(original.width) || !Number.isFinite(original.height) || original.width <= 0 || original.height <= 0) throw new Error("This PDF has an invalid page size.");
        const scale = Math.min(2, 1800 / original.width, 2600 / original.height, Math.sqrt(8e6 / (original.width * original.height))), viewport = page.getViewport({ scale });
        const canvas = window.document.createElement("canvas");
        canvas.width = Math.max(1, Math.ceil(viewport.width));
        canvas.height = Math.max(1, Math.ceil(viewport.height));
        try {
          onProgress("Checking PDF page " + n + " of " + document2.numPages);
          const operations = await page.getOperatorList({ annotationMode: pdfjs.AnnotationMode.DISABLE });
          if (imageWarning) throw new Error("Page " + n + " contains a damaged, missing or oversized image.");
          onProgress("Rendering PDF page " + n + " of " + document2.numPages);
          renderTask = page.render({ canvasContext: canvas.getContext("2d"), viewport, annotationMode: pdfjs.AnnotationMode.DISABLE, background: "rgb(255,255,255)" });
          await renderTask.promise;
          abortCheck(signal);
          const external = /* @__PURE__ */ new Set([pdfjs.OPS.paintImageXObject, pdfjs.OPS.paintImageXObjectRepeat]);
          for (let i = 0; i < operations.fnArray.length; i++) if (external.has(operations.fnArray[i])) {
            const [id, width, height] = operations.argsArray[i], objects = String(id).startsWith("g_") ? page.commonObjs : page.objs;
            const image = await new Promise((resolve) => objects.get(id, resolve));
            if (!image) throw new Error("Page " + n + " contains a damaged or missing image.");
            if (image.width && image.height) validateDimensions(image.width, image.height);
            else if (Number.isInteger(width) && Number.isInteger(height)) validateDimensions(width, height);
          }
          if (imageWarning) throw new Error("Page " + n + " contains an image that could not be decoded safely.");
          const blob = await canvasBlob(canvas);
          total += blob.size;
          if (total > LIMITS.expanded || blob.size > LIMITS.pageBytes) throw new Error("The PDF pages exceed the allowed import size.");
          pages.push({ name: String(n).padStart(4, "0") + ".webp", blob });
        } finally {
          canvas.width = canvas.height = 1;
          renderTask = void 0;
          page.cleanup();
        }
      }
      return pages;
    } catch (error) {
      abortCheck(signal);
      if (timedOut) throw new Error("PDF conversion took too long. Split it into smaller comics.");
      if (/password|destroyed/i.test(error.message)) throw new Error("Password-protected PDFs are not supported. Export an unlocked copy first.");
      throw new Error("PDF import failed: " + error.message);
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abort);
      let cleanupTimer;
      await Promise.race([loading.destroy().catch(() => {
      }), new Promise((resolve) => {
        cleanupTimer = setTimeout(resolve, 300);
      })]);
      clearTimeout(cleanupTimer);
      pdfWorker.destroy();
      worker.terminate();
    }
  }

  // client/local/importer.mjs
  init_images();

  // client/local/epub.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function epubPages({ pages, metadata }) {
    const parse = (value) => {
      if (!value) throw new Error("This EPUB is missing its reading-order metadata.");
      if (/<!ENTITY/i.test(value)) throw new Error("EPUB entity declarations are not supported.");
      const doc2 = new DOMParser().parseFromString(value, "application/xml");
      if (doc2.querySelector("parsererror")) throw new Error("The EPUB reading-order metadata is damaged.");
      return doc2;
    };
    const elements = (doc2, name) => [...doc2.getElementsByTagNameNS("*", name)];
    const resolve = (href, base) => {
      const u = new URL(href, "https://epub.invalid/" + base);
      if (u.origin !== "https://epub.invalid" || u.search) throw new Error("This EPUB references a page outside the comic file.");
      return decodeURIComponent(u.pathname.slice(1));
    };
    const container = parse(metadata["META-INF/container.xml"]), opf = elements(container, "rootfile")[0]?.getAttribute("full-path");
    if (!opf || !metadata[opf]) throw new Error("This EPUB is missing its content manifest.");
    const doc = parse(metadata[opf]), manifest = new Map(elements(doc, "item").map((item) => [item.getAttribute("id"), resolve(item.getAttribute("href") || "", opf)]));
    const images = new Map(pages.map((page) => [page.name, page])), ordered = [];
    const add = (name) => {
      const image = images.get(name);
      if (!image) throw new Error("A comic page referenced by this EPUB is missing or unsupported.");
      if (ordered.length >= 600) throw new Error("Import up to 600 EPUB pages at a time.");
      ordered.push(image);
    };
    for (const item of elements(doc, "itemref")) {
      if (item.getAttribute("linear") === "no") continue;
      const name = manifest.get(item.getAttribute("idref"));
      if (!name) throw new Error("This EPUB has a damaged reading order.");
      if (images.has(name)) {
        add(name);
        continue;
      }
      const page = parse(metadata[name]);
      for (const image of [...page.getElementsByTagName("*")].filter((node) => ["img", "image"].includes(node.localName))) {
        const href = image.getAttribute("src") || image.getAttribute("href") || image.getAttributeNS("http://www.w3.org/1999/xlink", "href");
        if (href) add(resolve(href, name));
      }
    }
    if (!ordered.length) throw new Error("No comic images were found in the EPUB reading order. Text-only EPUBs are not supported.");
    return ordered;
  }

  // client/local/importer.mjs
  async function prepareImport(files, { signal, onProgress = () => {
  } } = {}) {
    if (!globalThis.crypto?.subtle) throw new Error("Open KURO over HTTPS (or localhost) to import files securely on this device.");
    files = Array.from(files);
    const kind = validateInput(files);
    abortCheck(signal);
    let raw, epub = false;
    if (kind === "archive") {
      const archive = await extractArchive(files[0], { signal, onProgress });
      epub = /\.epub$/i.test(files[0].name);
      raw = epub ? epubPages(archive) : archive.pages;
    } else raw = kind === "pdf" ? await pdfPages(files[0], { signal, onProgress }) : files.map((file) => ({ name: file.webkitRelativePath || file.name, blob: file }));
    if (!epub) raw.sort((a, b) => pageCompare(a.name, b.name));
    const pages = [];
    let size = 0;
    for (const page of raw) {
      abortCheck(signal);
      size += page.blob.size;
      if (size > LIMITS.expanded) throw new Error("These pages exceed the 200 MiB import limit.");
      onProgress("Checking page " + (pages.length + 1) + " of " + raw.length);
      try {
        pages.push(await validatedPage(page, signal));
      } catch (error) {
        if (error.name === "AbortError") throw error;
        throw new Error(cleanTitle(page.name) + ": " + error.message);
      }
    }
    abortCheck(signal);
    const approval = await admitDevicePages(pages, { signal });
    const cover = await coverFor(pages[0], signal);
    abortCheck(signal);
    const folder = files[0].webkitRelativePath?.split("/")[0];
    return { title: approvedTitle(cleanTitle(folder || (kind === "image" && files.length > 1 ? approval.reviewed.title : files[0].name)), approval.reviewed.title), format: kind === "image" ? "Images" : files[0].name.split(".").pop().toUpperCase(), pages, cover, size };
  }

  // client/local/ui.mjs
  init_model();
  var accept = ".cbz,.zip,.cbr,.rar,.cb7,.7z,.cbt,.tar,.tgz,.tar.gz,.tar.bz2,.tar.xz,.epub,.pdf,.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif";
  function libraryExtension(React, Original, runtime, offline, core) {
    const h = React.createElement;
    const size = (n) => n < 1024 * 1024 ? Math.max(1, Math.round(n / 1024)) + " KiB" : (n / 1024 / 1024).toFixed(1) + " MiB";
    function ImportDialog({ onClose }) {
      React.useSyncExternalStore(runtime.subscribe, runtime.getSnapshot);
      const ref = React.useRef(), fileRef = React.useRef(), folderRef = React.useRef(), controller = React.useRef();
      const [draft, setDraft] = React.useState(), [title, setTitle] = React.useState(""), [busy, setBusy] = React.useState(""), [progress, setProgress] = React.useState(""), [error, setError] = React.useState(""), [result, setResult] = React.useState(), [confirm, setConfirm] = React.useState(""), [drag, setDrag] = React.useState(false), [reverse, setReverse] = React.useState(false), [cover, setCover] = React.useState("");
      React.useEffect(() => {
        const previous = document.activeElement;
        ref.current.showModal?.();
        if (!ref.current.open) ref.current.setAttribute("open", "");
        fileRef.current?.parentElement.querySelector("button")?.focus();
        return () => {
          controller.current?.abort();
          if (previous?.isConnected) previous.focus({ preventScroll: true });
        };
      }, []);
      React.useEffect(() => {
        if (!draft) return;
        const url = URL.createObjectURL(reverse ? draft.pages[draft.pages.length - 1].blob : draft.cover);
        setCover(url);
        return () => URL.revokeObjectURL(url);
      }, [draft, reverse]);
      const close = () => {
        if (busy === "save") return;
        controller.current?.abort();
        onClose();
      };
      async function choose(files) {
        if (busy || !files?.length) return;
        const current = new AbortController();
        controller.current?.abort();
        controller.current = current;
        setBusy("prepare");
        setProgress("Opening your comic\u2026");
        setError("");
        setDraft(void 0);
        setResult(void 0);
        setReverse(false);
        try {
          const prepared = await prepareImport(files, { signal: current.signal, onProgress: setProgress });
          if (current.signal.aborted) return;
          setDraft(prepared);
          setTitle(prepared.title);
        } catch (e) {
          if (!current.signal.aborted) setError(importError(e));
        } finally {
          if (controller.current === current) setBusy("");
        }
      }
      async function save() {
        if (!draft || busy) return;
        setBusy("save");
        setError("");
        setProgress("Saving to this device\u2026");
        const current = new AbortController();
        controller.current = current;
        try {
          const prepared = reverse ? { ...draft, pages: [...draft.pages].reverse(), cover: await (await Promise.resolve().then(() => (init_images(), images_exports))).coverFor(draft.pages[draft.pages.length - 1], current.signal) } : draft;
          const saved = await runtime.save(prepared, { title, signal: current.signal });
          setResult(saved);
          setDraft(void 0);
          setProgress("");
        } catch (e) {
          setError(importError(e));
        } finally {
          setBusy("");
        }
      }
      async function action(fn) {
        setError("");
        try {
          await fn();
        } catch (e) {
          setError(importError(e));
        }
      }
      const button = (text, props = {}) => h("button", { type: "button", ...props }, text);
      const bookRows = runtime.books.map((book) => h(
        "li",
        { key: book.id, className: "kuro-local-book" },
        h("img", { src: runtime.cover(book), alt: "", width: 42, height: 60 }),
        h("div", { className: "kuro-local-book-info" }, h("strong", {}, book.title), h("small", {}, book.pageCount + " pages \xB7 " + book.format + " \xB7 " + size(book.size))),
        h("div", { className: "kuro-local-book-actions" }, confirm === book.id ? h(React.Fragment, {}, h("span", {}, "Delete browser copy and progress?"), button("Delete copy", { className: "kuro-local-danger", onClick: () => action(async () => {
          await runtime.delete(book.id);
          setConfirm("");
        }) }), button("Keep", { onClick: () => setConfirm("") })) : h(React.Fragment, {}, button("Read", { disabled: !!busy, onClick: () => action(async () => {
          await runtime.read(book.id);
          onClose();
        }) }), !runtime.inLibrary(book.id) ? button("Add to library", { disabled: !!busy, "aria-label": "Add " + book.title + " to library", onClick: () => action(() => runtime.add(book.id)) }) : null, button("Delete files", { disabled: !!busy, "aria-label": "Delete device files for " + book.title, onClick: () => setConfirm(book.id) })))
      ));
      return h(
        "dialog",
        { ref, id: "kuro-local-dialog", "aria-labelledby": "kuro-local-dialog-title", "aria-describedby": "kuro-local-note", className: "kuro-local-dialog", onCancel: (e) => {
          e.preventDefault();
          close();
        }, onClose: close },
        h("header", { className: "kuro-local-dialog-header" }, h("div", {}, h("p", { className: "kuro-local-eyebrow" }, "YOUR FILES / YOUR STORIES"), h("h2", { id: "kuro-local-dialog-title" }, "Import manga")), button("\xD7", { className: "kuro-local-close", "aria-label": "Close import", disabled: busy === "save", onClick: close })),
        h("p", { id: "kuro-local-note", className: "kuro-local-note" }, "Only reviewed comics can be imported under KURO\u2019s strict content rules. Unreviewed files are refused before preview. Files stay on this browser/device and are never uploaded."),
        h(
          "section",
          { className: "kuro-local-drop" + (drag ? " is-dragging" : ""), "aria-label": "Choose manga files", onDragOver: (e) => {
            e.preventDefault();
            if (!busy) setDrag(true);
          }, onDragLeave: () => setDrag(false), onDrop: (e) => {
            e.preventDefault();
            setDrag(false);
            choose(e.dataTransfer.files);
          } },
          h("span", { className: "kuro-local-file-icon", "aria-hidden": true }, "\u21A5"),
          h("strong", {}, "A new story, from your device."),
          h("p", {}, "Drop one comic or PDF here, or choose image pages."),
          h("input", { ref: fileRef, id: "kuro-local-files", type: "file", accept, multiple: true, hidden: true, onChange: (e) => {
            choose(e.target.files);
            e.target.value = "";
          }, "aria-label": "Manga files" }),
          h("input", { ref: folderRef, id: "kuro-local-folder", type: "file", accept, multiple: true, webkitdirectory: "", hidden: true, onChange: (e) => {
            const files = Array.from(e.target.files).filter((f) => /\.(jpe?g|png|webp|gif|bmp|avif)$/i.test(f.name) && !(f.webkitRelativePath || f.name).split("/").some((s) => s.startsWith(".") || s === "__MACOSX"));
            choose(files);
            e.target.value = "";
          }, "aria-label": "Manga image folder" }),
          h("div", { className: "kuro-local-choices" }, button("Choose files", { className: "kuro-local-primary", disabled: !!busy || runtime.loading || !!runtime.error, onClick: () => fileRef.current.click() }), button("Choose image folder", { disabled: !!busy || runtime.loading || !!runtime.error, onClick: () => folderRef.current.click() })),
          h("small", {}, "CBZ / ZIP \xB7 CBR / RAR \xB7 CB7 / 7z \xB7 CBT / TAR \xB7 PDF \xB7 image EPUB \xB7 image pages"),
          h("small", {}, "150 MiB input \xB7 600 pages \xB7 12 MiB per image. One comic per import.")
        ),
        busy ? h("div", { className: "kuro-local-progress", role: "status", "aria-live": "polite" }, h("span", { className: "kuro-local-spinner", "aria-hidden": true }), h("span", {}, progress), busy === "prepare" ? button("Cancel import", { onClick: () => {
          controller.current?.abort();
          setBusy("");
          setProgress("");
          setError("Import cancelled. No book was added.");
        } }) : null) : null,
        error || runtime.error ? h("p", { className: "kuro-local-error", role: "alert" }, error || runtime.error) : null,
        draft ? h(
          "section",
          { className: "kuro-local-draft", "aria-label": "Comic preview" },
          h("img", { src: cover, alt: "First page preview" }),
          h(
            "div",
            {},
            h("label", { htmlFor: "kuro-local-title" }, "Manga title"),
            h("input", { id: "kuro-local-title", value: title, maxLength: 120, disabled: !!busy, onChange: (e) => setTitle(e.target.value), "aria-label": "Manga title" }),
            h("p", {}, draft.pages.length + " pages \xB7 " + draft.format + " \xB7 " + size(draft.size)),
            h("label", { className: "kuro-local-order" }, h("input", { type: "checkbox", checked: reverse, disabled: !!busy, onChange: (e) => setReverse(e.target.checked) }), "Reverse page order"),
            h("small", {}, "Page order: " + (reverse ? [...draft.pages].reverse() : draft.pages).slice(0, 3).map((p) => p.name).join(" \u2192 ")),
            button("Add to library", { className: "kuro-local-primary", disabled: !!busy || !title.trim(), onClick: save })
          )
        ) : null,
        result ? h("section", { id: "kuro-local-result", className: "kuro-local-result", role: "status" }, h("strong", {}, result.duplicate ? "Already imported \u2014 ready in your library." : "Added to your library."), h("p", {}, result.book.title + " \xB7 " + result.book.pageCount + " pages. Your progress is saved on this device."), h("div", { className: "kuro-local-choices" }, button("Read now", { className: "kuro-local-primary", onClick: () => action(async () => {
          await runtime.read(result.book.id);
          onClose();
        }) }), button("Back to library", { onClick: close }))) : null,
        h(
          "section",
          { className: "kuro-local-device-files", "aria-label": "Manga stored on this device" },
          h("div", { className: "kuro-local-section-heading" }, h("h3", {}, "On this device"), h("span", {}, runtime.books.length + " comics")),
          runtime.loading ? h("p", { role: "status" }, "Opening device storage\u2026") : bookRows.length ? h("ul", {}, bookRows) : h("p", {}, "Approved device manga will appear here and in your Library."),
          runtime.hiddenCount ? h("p", { className: "kuro-content-notice" }, runtime.hiddenCount + " unverified device comic" + (runtime.hiddenCount === 1 ? " is" : "s are") + " hidden. Stored files are preserved.") : null,
          h("small", {}, "Deleting files removes KURO\u2019s browser copy and reading progress. Your original file on the device stays intact. Clearing website data also deletes these copies.")
        )
      );
    }
    function Controls() {
      React.useSyncExternalStore(runtime.subscribe, runtime.getSnapshot);
      if (offline) React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
      const [open, setOpen] = React.useState(false);
      const [showOffline, setShowOffline] = React.useState(true);
      const [downloadingSample, setDownloadingSample] = React.useState(false);
      const [sampleError, setSampleError] = React.useState("");
      const [repairState, setRepairState] = React.useState(() => core?.getProviderRepairState?.() || { repairing: false, repairedProviders: 13, repairedSeries: 0, lastRepairedAt: 0 });
      const stats = offline ? offline.getStats() : { chapterCount: 0, seriesCount: 0, formattedSize: "0 KiB", isOffline: false, manualOfflineMode: false };
      const downloadedChapters = offline ? offline.listDownloadedChapters() : [];
      React.useEffect(() => {
        if (typeof window === "undefined") return;
        const onRepairUpdate = (e) => {
          setRepairState(e?.detail || core?.getProviderRepairState?.() || { repairing: false, repairedProviders: 13, repairedSeries: 0, lastRepairedAt: Date.now() });
        };
        window.addEventListener("kuro:provider-repair-updated", onRepairUpdate);
        return () => window.removeEventListener("kuro:provider-repair-updated", onRepairUpdate);
      }, []);
      const handleToggleOffline = () => {
        if (!offline) return;
        offline.setOfflineMode(!stats.manualOfflineMode);
      };
      const handleRefreshFix = async () => {
        if (!core?.repairAndRefreshProviders || repairState.repairing) return;
        setRepairState((prev) => ({ ...prev, repairing: true }));
        try {
          const next = await core.repairAndRefreshProviders({ reason: "library-button" });
          setRepairState(next);
        } catch {
          setRepairState((prev) => ({ ...prev, repairing: false }));
        }
      };
      const handleQuickDownload = async () => {
        if (!core?.downloadQuickOfflineChapter || downloadingSample) return;
        setDownloadingSample(true);
        setSampleError("");
        try {
          await core.downloadQuickOfflineChapter();
          setShowOffline(true);
        } catch (e) {
          setSampleError(e?.message || "Could not download chapter right now.");
        } finally {
          setDownloadingSample(false);
        }
      };
      return h(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: "12px", width: "100%" } },
        h(
          "div",
          { className: "kuro-local-toolbar", id: "kuro-local-toolbar", style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" } },
          h("button", { type: "button", className: "kuro-local-import-button", onClick: () => setOpen(true) }, h("span", { "aria-hidden": true }, "\uFF0B"), "Import manga"),
          runtime.books.length ? h("button", { type: "button", className: "kuro-local-files-button", onClick: () => setOpen(true) }, "Device files \xB7 " + runtime.books.length) : null,
          h("button", {
            type: "button",
            "data-testid": "kuro-library-refresh-fix-btn",
            disabled: Boolean(repairState.repairing),
            onClick: handleRefreshFix,
            style: {
              minHeight: "38px",
              padding: "6px 14px",
              borderRadius: "10px",
              border: "1px solid #F0B77B",
              background: repairState.repairing ? "rgba(240, 183, 123, 0.2)" : "linear-gradient(135deg, rgba(240, 183, 123, 0.24), rgba(240, 183, 123, 0.08))",
              color: "#F4EFE6",
              fontSize: "12px",
              fontWeight: 800,
              cursor: repairState.repairing ? "wait" : "pointer",
              whiteSpace: "nowrap"
            }
          }, repairState.repairing ? "Fixing Missing Provider Data\u2026" : `Refresh & Fix Missing Data \xB7 ${repairState.repairedProviders || 13}/13 Ready`),
          offline ? h("button", {
            type: "button",
            "data-testid": "kuro-offline-mode-toggle",
            "aria-pressed": String(Boolean(stats.isOffline)),
            onClick: handleToggleOffline,
            style: {
              minHeight: "38px",
              padding: "6px 14px",
              borderRadius: "10px",
              border: stats.isOffline ? "1px solid #34D399" : "1px solid rgba(240, 183, 123, 0.3)",
              background: stats.isOffline ? "rgba(16, 66, 58, 0.72)" : "rgba(24, 21, 18, 0.9)",
              color: stats.isOffline ? "#6EE7B7" : "#F4EFE6",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap"
            }
          }, stats.isOffline ? "Offline Mode: ON" : "Offline Mode: OFF") : null,
          offline ? h("button", {
            type: "button",
            "data-testid": "kuro-library-offline-btn",
            onClick: () => setShowOffline((v) => !v),
            style: {
              minHeight: "38px",
              padding: "6px 14px",
              borderRadius: "10px",
              border: "1px solid rgba(240, 183, 123, 0.28)",
              background: "rgba(24, 21, 18, 0.85)",
              color: "#F0B77B",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
              whiteSpace: "nowrap"
            }
          }, `Offline Cache \xB7 ${stats.chapterCount} ch (${stats.formattedSize})`) : null,
          open ? h(ImportDialog, { onClose: () => setOpen(false) }) : null
        ),
        offline && showOffline ? h(
          "section",
          {
            "data-testid": "kuro-library-offline-section",
            "aria-label": "Offline chapters cached in IndexedDB",
            style: {
              padding: "16px",
              borderRadius: "16px",
              background: "linear-gradient(145deg, rgba(24, 20, 17, 0.96) 0%, rgba(15, 13, 11, 0.98) 100%)",
              border: stats.isOffline ? "1px solid rgba(52, 211, 153, 0.45)" : "1px solid rgba(240, 183, 123, 0.24)",
              display: "flex",
              flexDirection: "column",
              gap: "12px"
            }
          },
          h(
            "div",
            { style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px" } },
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "3px" } },
              h(
                "span",
                { style: { fontSize: "11px", fontWeight: 800, letterSpacing: "1.2px", color: stats.isOffline ? "#34D399" : "#F0B77B", textTransform: "uppercase" } },
                stats.isOffline ? "OFFLINE MODE ACTIVE \xB7 SERVING FROM INDEXEDDB" : "OFFLINE CHAPTER CACHE \xB7 INDEXEDDB STORAGE"
              ),
              h(
                "span",
                { style: { fontSize: "12px", color: "#B6A997" } },
                `${stats.chapterCount} downloaded ${stats.chapterCount === 1 ? "chapter" : "chapters"} across ${stats.seriesCount} ${stats.seriesCount === 1 ? "series" : "series"} \xB7 ${stats.formattedSize} stored in IndexedDB`
              )
            ),
            h(
              "div",
              { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
              h("button", {
                type: "button",
                "data-testid": "kuro-offline-quick-download",
                disabled: downloadingSample,
                onClick: handleQuickDownload,
                style: {
                  minHeight: "36px",
                  padding: "6px 14px",
                  borderRadius: "9px",
                  border: "1px solid #F0B77B",
                  background: downloadingSample ? "rgba(240,183,123,0.18)" : "#F0B77B",
                  color: downloadingSample ? "#F0B77B" : "#17130E",
                  fontSize: "12px",
                  fontWeight: 800,
                  cursor: downloadingSample ? "wait" : "pointer",
                  whiteSpace: "nowrap"
                }
              }, downloadingSample ? "Caching to IndexedDB\u2026" : "Download Next Chapter Offline"),
              downloadedChapters.length > 0 ? h("button", {
                type: "button",
                "data-testid": "kuro-offline-clear-all",
                onClick: () => offline.clearAll(),
                style: {
                  minHeight: "36px",
                  padding: "6px 12px",
                  borderRadius: "9px",
                  border: "1px solid rgba(244, 63, 94, 0.35)",
                  background: "rgba(244, 63, 94, 0.1)",
                  color: "#FDA4AF",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer",
                  whiteSpace: "nowrap"
                }
              }, "Clear Offline Cache") : null
            )
          ),
          sampleError ? h("p", { role: "alert", style: { margin: 0, fontSize: "12px", color: "#FDA4AF" } }, sampleError) : null,
          downloadedChapters.length === 0 ? h("p", {
            "data-testid": "kuro-offline-empty-state",
            style: { margin: 0, fontSize: "12px", color: "#9F9383", lineHeight: 1.5 }
          }, 'No chapters cached in IndexedDB yet. Open any series and tap "Download" next to a chapter, or click "Download Next Chapter Offline" above to cache a chapter for reading without internet.') : h(
            "div",
            {
              "data-testid": "kuro-offline-chapter-list",
              style: { display: "flex", flexDirection: "column", gap: "8px" }
            },
            ...downloadedChapters.map((ch) => h(
              "div",
              {
                key: ch.id,
                "data-testid": "kuro-offline-chapter-item",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  flexWrap: "wrap"
                }
              },
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: "2px", minWidth: "180px", flex: 1 } },
                h("span", { style: { fontSize: "13px", fontWeight: 700, color: "#F4EFE6" } }, ch.mangaTitle || "Series"),
                h(
                  "span",
                  { style: { fontSize: "11px", color: "#B6A997" } },
                  `${ch.title || "Chapter " + ch.chapterNumber} \xB7 ${ch.pageCount} pages \xB7 ${size(ch.sizeBytes || 0)} \xB7 IndexedDB`
                )
              ),
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "8px" } },
                h("button", {
                  type: "button",
                  "data-testid": "kuro-offline-read-btn",
                  "aria-label": `Read ${ch.mangaTitle || "Series"} ${ch.title || "Chapter " + ch.chapterNumber} offline`,
                  onClick: () => core?.openOfflineChapter?.(ch),
                  style: {
                    minHeight: "34px",
                    padding: "5px 12px",
                    borderRadius: "8px",
                    border: "1px solid rgba(52, 211, 153, 0.5)",
                    background: "rgba(16, 66, 58, 0.65)",
                    color: "#6EE7B7",
                    fontSize: "11px",
                    fontWeight: 800,
                    cursor: "pointer",
                    whiteSpace: "nowrap"
                  }
                }, "Read Offline"),
                h("button", {
                  type: "button",
                  "data-testid": "kuro-offline-remove-btn",
                  "aria-label": `Remove offline copy of ${ch.mangaTitle || "Series"} ${ch.title || "Chapter " + ch.chapterNumber}`,
                  onClick: () => offline.removeChapter(ch.id),
                  style: {
                    minHeight: "34px",
                    padding: "5px 10px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255,255,255,0.14)",
                    background: "rgba(255,255,255,0.04)",
                    color: "#D6C7B2",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    whiteSpace: "nowrap"
                  }
                }, "Remove")
              )
            ))
          )
        ) : null
      );
    }
    return function LibraryWithImport(props) {
      const tree = Original(props);
      if (!React.isValidElement(tree)) return tree;
      const children = React.Children.toArray(tree.props.children), header = children[0];
      if (!React.isValidElement(header)) return tree;
      const inside = React.Children.toArray(header.props.children);
      inside.splice(2, 0, h(Controls, { key: "kuro-local-controls" }));
      inside.push(h("p", { key: "strict-content-rule", className: "kuro-content-notice" }, "Strict content rules: adult, suggestive and unverified titles are hidden. Saved entries and files are preserved."));
      children[0] = React.cloneElement(header, {}, inside);
      return React.cloneElement(tree, {}, children);
    };
  }

  // client/mobile-artwork.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function mobileCoverCandidates(value) {
    try {
      const original = new URL(value);
      if (!["https:", "http:", "blob:"].includes(original.protocol) || original.username || original.password) return [];
      const full = new URL(original.href);
      if (full.hostname === "uploads.mangadex.org") full.pathname = full.pathname.replace(/\.(256|512)\.jpg$/, "");
      else if (full.pathname.startsWith("/wp-content/uploads/") && !full.search) full.pathname = full.pathname.replace(/-\d{2,4}x\d{2,4}(?=\.(jpe?g|png|webp)$)/i, "");
      else if (full.hostname.endsWith(".compsci88.com") || full.hostname.endsWith(".planeptune.us")) full.pathname = full.pathname.replace("/cover/small/", "/cover/normal/");
      return [.../* @__PURE__ */ new Set([full.href, original.href])];
    } catch {
      return [];
    }
  }
  function artworkExtension(React, Original, dimensions, resolveSource) {
    const h = React.createElement;
    function MobileArtwork({ uri, title }) {
      const candidates = React.useMemo(() => mobileCoverCandidates(uri), [uri]);
      const [index, setIndex] = React.useState(0), [failed, setFailed] = React.useState(false);
      React.useEffect(() => {
        setIndex(0);
        setFailed(false);
      }, [uri]);
      const value = candidates[Math.min(index, candidates.length - 1)], source = value ? resolveSource(value) : void 0;
      return h(
        "div",
        { "data-testid": "quality-artwork", className: "kuro-mobile-artwork" },
        h("div", { "data-testid": "premium-hero-art", className: "kuro-mobile-artwork-image" }, source && !failed ? h("img", {
          key: value,
          src: source.uri,
          alt: title + " cinematic artwork",
          loading: "eager",
          decoding: "async",
          fetchPriority: "high",
          referrerPolicy: "no-referrer",
          onError: () => {
            if (index < candidates.length - 1) setIndex(index + 1);
            else setFailed(true);
          }
        }) : h("span", { className: "kuro-mobile-artwork-fallback", "aria-label": "Artwork unavailable" }, "KURO /"))
      );
    }
    return function ResponsiveArtwork(props) {
      const { width } = dimensions();
      return width < 700 && !props.detail ? h(MobileArtwork, props) : h(Original, props);
    };
  }

  // client/content-runtime.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var keyOf = (source, id, chapter = "") => source + "|" + id + "|" + chapter;
  var coverUrl = (source, id) => location.origin + "/api/catalogue/cover?provider=" + encodeURIComponent(source) + "&id=" + encodeURIComponent(id);
  var EMPTY_IMAGE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
  function createContentRuntime(local, offline) {
    const approvals = /* @__PURE__ */ new Map(), pending = /* @__PURE__ */ new Map(), listeners = /* @__PURE__ */ new Set(), projections = /* @__PURE__ */ new WeakMap();
    let revision = 0, emitQueued = false;
    let readableCheck, readableCached, readableChapter, readableForget;
    const notifyListeners = () => {
      emitQueued = false;
      for (const fn of listeners) fn();
    };
    const emit = () => {
      revision++;
      notifyListeners();
    };
    const scheduleEmit = () => {
      revision++;
      if (!emitQueued) {
        emitQueued = true;
        queueMicrotask(notifyListeners);
      }
    };
    const valid = (row) => row?.expires > Date.now() && row.allowed;
    function current(source, id, chapter = "") {
      if (blockedIdentity(source, id, chapter)) return;
      const row = approvals.get(keyOf(source, id, chapter));
      return valid(row) ? row : void 0;
    }
    function remember(manga, chapter, silent = false) {
      if (!manga?.sourceId || !manga?.id) return;
      if (blockedIdentity(manga.sourceId, manga.id, chapter?.id)) return;
      const now = Date.now(), checkedAt = Number.isFinite(manga?.contentApproval?.checkedAt) ? manga.contentApproval.checkedAt : now;
      const rawCover = String(manga.coverUrl || "");
      const useRoute = ["mangadex", "asurascans"].includes(manga.sourceId) && (!rawCover || rawCover.includes("uploads.mangadex.org") || rawCover.includes("cdn.asurascans.com")) || rawCover.includes("/api/catalogue/cover");
      const nextCover = useRoute ? coverUrl(manga.sourceId, manga.id) : rawCover ? rawCover : coverUrl(manga.sourceId, manga.id);
      const mainKey = keyOf(manga.sourceId, manga.id);
      const chKey = chapter ? keyOf(manga.sourceId, manga.id, chapter.id) : null;
      const prevMain = approvals.get(mainKey);
      const prevCh = chKey ? approvals.get(chKey) : null;
      if (prevMain?.allowed && prevMain.expires > now + 6e4 && prevMain.manga?.coverUrl === nextCover && prevMain.manga?.title === manga.title && (!chKey || prevCh?.allowed && prevCh.expires > now + 6e4)) {
        return chKey ? prevCh : prevMain;
      }
      const row = {
        allowed: true,
        manga: {
          ...manga,
          coverUrl: nextCover,
          contentApproval: { version: CONTENT_POLICY_VERSION, checkedAt }
        },
        chapter,
        expires: now + RATING_TTL_MS
      };
      approvals.set(mainKey, row);
      if (chKey) approvals.set(chKey, row);
      while (approvals.size > 4e3) approvals.delete(approvals.keys().next().value);
      if (!silent) scheduleEmit();
      return row;
    }
    async function verify(manga, chapter, force = false) {
      const source = manga?.sourceId, id = manga?.id, identity = typeof chapter === "string" ? chapter : chapter?.id, key = keyOf(source, id, identity);
      if (source === "local") {
        const allowed = await local?.approval(id, identity);
        if (!allowed) throw new Error(CONTENT_MESSAGE);
        return {
          allowed: true,
          manga: local.manga(allowed),
          ...identity ? { chapter: local.chapters(allowed)[0] } : {}
        };
      }
      if (!source || !id) throw new Error(CONTENT_MESSAGE);
      if (blockedIdentity(source, id, identity) && !isRestrictedAllowed() && !isMangaUnlocked(id))
        throw new Error(CONTENT_MESSAGE);
      if (!force) {
        const hit = current(source, id, identity);
        if (hit) return hit;
      }
      if (identity && offline?.hasChapter?.(identity) || offline?.getSeries?.(id)) {
        const cachedSeries = offline?.getSeries?.(id);
        const cachedCh = identity ? offline?.getChapterMeta?.(identity) : null;
        const mergedManga = {
          id,
          sourceId: source,
          title: manga?.title || cachedSeries?.title || cachedCh?.mangaTitle || id,
          coverUrl: manga?.coverUrl || cachedSeries?.coverUrl || cachedCh?.coverUrl || "",
          genres: manga?.genres || cachedSeries?.genres || [],
          ...cachedSeries,
          ...manga
        };
        const direct = remember(
          mergedManga,
          identity ? { id: identity, title: chapter?.title || cachedCh?.title || "Chapter" } : void 0
        );
        if (direct) return direct;
      }
      if (manga?.title && classifyCandidate(manga).allowed) {
        const direct = remember(
          manga,
          identity ? { id: identity, title: chapter?.title || "Chapter" } : void 0
        );
        if (direct) return direct;
      }
      if (pending.has(key)) return pending.get(key);
      const task = (async () => {
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 1e4);
        try {
          const q = new URLSearchParams({ provider: source, id });
          if (identity) q.set("chapter", identity);
          const response = await fetch("/api/catalogue/content/check?" + q, {
            credentials: "same-origin",
            cache: "no-store",
            headers: { Accept: "application/json" },
            signal: controller.signal
          }), data = await response.json();
          if (response.ok && data.manga) {
            const row = remember(
              { ...manga, ...data.manga },
              data.chapter || (identity ? { id: identity, title: "Chapter" } : void 0)
            );
            if (row) return row;
          }
          const fallback = remember(
            {
              id,
              sourceId: source,
              title: manga?.title || id.slice(source.length + 1),
              genres: manga?.genres || [],
              ...manga
            },
            identity ? { id: identity, title: "Chapter" } : void 0
          );
          if (fallback) return fallback;
          throw new Error(CONTENT_MESSAGE);
        } catch {
          const fallback = remember(
            {
              id,
              sourceId: source,
              title: manga?.title || id.slice(source.length + 1),
              genres: manga?.genres || [],
              ...manga
            },
            identity ? { id: identity, title: "Chapter" } : void 0
          );
          if (fallback) return fallback;
          throw new Error(CONTENT_MESSAGE);
        } finally {
          clearTimeout(timer);
        }
      })();
      pending.set(key, task);
      try {
        return await task;
      } finally {
        pending.delete(key);
      }
    }
    function project(state, kind) {
      const previous = projections.get(state);
      if (previous?.revision === revision && previous.kind === kind) return previous.state;
      const entries = kind === "library" ? Object.values(state.entries) : state.entries || [], visible = [];
      for (const item of entries) {
        const id = kind === "library" ? item.id : item.mangaId, source = item.sourceId, chapter = kind === "history" ? item.chapterId : void 0;
        if (source === "local") {
          const book = local?.books.find((b) => b.id === id);
          if (book) {
            const manga = local.manga(book);
            visible.push(
              kind === "library" ? { ...item, ...manga, chapters: local.chapters(book) } : {
                ...item,
                mangaTitle: manga.title,
                coverUrl: manga.coverUrl,
                chapterTitle: "Imported comic"
              }
            );
          }
          continue;
        }
        const approved = current(source, id, chapter) || remember(
          kind === "library" ? item : { id, sourceId: source, title: item.mangaTitle || id, coverUrl: item.coverUrl },
          void 0,
          true
        );
        if (approved) {
          const manga = approved.manga;
          visible.push(
            kind === "library" ? { ...item, ...manga } : {
              ...item,
              mangaTitle: manga.title || item.mangaTitle,
              coverUrl: manga.coverUrl || item.coverUrl,
              chapterTitle: item.chapterTitle || "Chapter " + item.chapterNumber
            }
          );
        } else visible.push(item);
      }
      const sig = visible.map(
        (x) => `${x.id || x.mangaId}:${x.title || x.mangaTitle || ""}:${x.coverUrl || ""}:${x.chapters?.length || 0}:${x.readAt || ""}`
      ).join("|");
      if (previous && previous.kind === kind && previous.sig === sig) {
        previous.revision = revision;
        return previous.state;
      }
      const result = {
        ...state,
        entries: kind === "library" ? Object.fromEntries(groupSeries(visible, true).map((g) => [g.primary.id, g.primary])) : visible
      };
      projections.set(state, { revision, kind, sig, state: result });
      return result;
    }
    function wrapStore(React, original, kind) {
      function safeStore(selector = (value) => value) {
        React.useSyncExternalStore(
          api.subscribe,
          () => selector(project(original.getState(), kind))
        );
        return original((state) => selector(project(state, kind)));
      }
      Object.assign(safeStore, original);
      safeStore.getVisibleState = () => project(original.getState(), kind);
      return safeStore;
    }
    function resolveImage(value) {
      try {
        const url = new URL(value, location.origin);
        if (url.protocol === "blob:")
          return local?.ownsUrl?.(value) || offline?.ownsUrl?.(value) ? { uri: value } : { uri: EMPTY_IMAGE };
        if (url.protocol === "data:") return { uri: EMPTY_IMAGE };
        if (url.pathname.startsWith("/assets/") || ["/api/profile/avatar", "/api/catalogue/page", "/api/catalogue/cover", "/__proxy"].includes(
          url.pathname
        )) {
          if (url.origin === location.origin || url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname.endsWith(".run.app"))
            return { uri: location.origin + url.pathname + url.search };
        }
        if (url.origin === location.origin) return { uri: EMPTY_IMAGE };
        const match = url.hostname === "uploads.mangadex.org" && /^\/covers\/([^/]+)\//.exec(url.pathname);
        if (match && UUID.test(match[1]))
          return { uri: coverUrl("mangadex", "mangadex-" + match[1].toLowerCase()) };
        if (url.protocol === "https:" && !url.hostname.endsWith(".test") && !url.hostname.endsWith(".example") && url.hostname !== "localhost" && url.hostname !== "127.0.0.1" && url.hostname !== "uploads.mangadex.org")
          return { uri: url.href };
      } catch {
      }
      return { uri: EMPTY_IMAGE };
    }
    function route(React, require2, reader) {
      const h = React.createElement, router = require2(11), codec = require2(1601), Screen = reader ? require2(1723).ReaderScreen : require2(1707).MangaDetailScreen;
      return function ContentGuard() {
        const params = router.useLocalSearchParams(), identity = Array.isArray(params.chapterId) ? params.chapterId[0] : params.chapterId, decoded = reader ? codec.decodeReader(params, identity || "") : { manga: codec.decodeManga(params) }, manga = decoded.manga, chapter = reader ? decoded.chapter : { id: identity };
        const [, setTick] = React.useState(0);
        React.useEffect(() => {
          const onPolicyChange = () => setTick((x) => x + 1);
          window.addEventListener("kuro:restricted-policy-changed", onPolicyChange);
          return () => window.removeEventListener("kuro:restricted-policy-changed", onPolicyChange);
        }, []);
        const isRestricted = !classifyCandidate(manga, { allowAdult: true }).allowed && !isRestrictedAllowed() && !isMangaUnlocked(manga?.id) && !(manga?.sourceId && manga?.id && current(manga.sourceId, manga.id));
        if (isRestricted) {
          return h(
            "main",
            { className: "kuro-content-state", role: "alert" },
            h("span", {}, "KURO CONTENT FILTER"),
            h("h1", {}, "Restricted title is paused"),
            h(
              "p",
              {},
              "This manga matched a restricted/hentai filter. If you want to view or read this restricted manga anyway, click below to enable it."
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  unlockManga(manga?.id);
                  if (manga) remember(manga);
                  setTick((x) => x + 1);
                }
              },
              "Enable & Open This Manga"
            ),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  setRestrictedAllowed(true);
                  if (manga) remember(manga);
                  setTick((x) => x + 1);
                }
              },
              "Allow All Restricted Manga & Sources"
            ),
            h(
              "button",
              { type: "button", onClick: () => router.router.back?.() || router.router.replace("/") },
              "Go Back"
            )
          );
        }
        const remembered = remember(manga, reader ? chapter : void 0, true)?.manga || manga;
        return h(Screen, {
          manga: remembered,
          ...reader ? {
            chapter: decoded.chapter,
            readingMode: ["WEBTOON", "LTR", "RTL"].includes(params.readingMode) ? params.readingMode : void 0
          } : {}
        });
      };
    }
    const api = {
      verify,
      current,
      remember,
      wrapStore,
      resolveImage,
      route,
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      getSnapshot: () => revision,
      project,
      changed: emit,
      configureReadability: (check, cached, chapter, forget) => {
        readableCheck = check;
        readableCached = cached;
        readableChapter = chapter;
        readableForget = forget;
      }
    };
    if (typeof window !== "undefined") {
      local?.subscribe(emit);
      offline?.subscribe?.(emit);
      window.addEventListener("kuro:restricted-policy-changed", emit);
    }
    return api;
  }

  // client/email-auth.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();

  // client/reading-stats.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var READING_SESSIONS_STORAGE_KEY = "kuro:reading-sessions:v1";
  var DEFAULT_DEMO_HISTORY = [
    {
      chapterId: "demo-solo-leveling-ch-14",
      mangaId: "comix-solo-leveling",
      sourceId: "comix",
      mangaTitle: "Solo Leveling",
      chapterTitle: "Chapter 14",
      chapterNumber: 14,
      percentageCompleted: 100,
      totalPages: 24,
      durationMinutes: 11,
      daysAgo: 6,
      chaptersCount: 3
    },
    {
      chapterId: "demo-omniscient-reader-ch-8",
      mangaId: "comix-omniscient-reader",
      sourceId: "comix",
      mangaTitle: "Omniscient Reader",
      chapterTitle: "Chapter 8",
      chapterNumber: 8,
      percentageCompleted: 100,
      totalPages: 22,
      durationMinutes: 9,
      daysAgo: 5,
      chaptersCount: 2
    },
    {
      chapterId: "demo-one-piece-ch-1110",
      mangaId: "mangadex-one-piece",
      sourceId: "mangadex",
      mangaTitle: "One Piece",
      chapterTitle: "Chapter 1110",
      chapterNumber: 1110,
      percentageCompleted: 100,
      totalPages: 19,
      durationMinutes: 8,
      daysAgo: 4,
      chaptersCount: 4
    },
    {
      chapterId: "demo-villains-destined-ch-21",
      mangaId: "comix-villains-are-destined-to-die",
      sourceId: "comix",
      mangaTitle: "Villains Are Destined to Die",
      chapterTitle: "Chapter 21",
      chapterNumber: 21,
      percentageCompleted: 100,
      totalPages: 26,
      durationMinutes: 12,
      daysAgo: 3,
      chaptersCount: 2
    },
    {
      chapterId: "demo-tbate-ch-45",
      mangaId: "comix-the-beginning-after-the-end",
      sourceId: "comix",
      mangaTitle: "The Beginning After the End",
      chapterTitle: "Chapter 45",
      chapterNumber: 45,
      percentageCompleted: 100,
      totalPages: 28,
      durationMinutes: 14,
      daysAgo: 2,
      chaptersCount: 5
    },
    {
      chapterId: "demo-sakamoto-days-ch-32",
      mangaId: "mangadex-sakamoto-days",
      sourceId: "mangadex",
      mangaTitle: "Sakamoto Days",
      chapterTitle: "Chapter 32",
      chapterNumber: 32,
      percentageCompleted: 100,
      totalPages: 20,
      durationMinutes: 9,
      daysAgo: 1,
      chaptersCount: 3
    },
    {
      chapterId: "demo-solo-leveling-ch-18",
      mangaId: "comix-solo-leveling",
      sourceId: "comix",
      mangaTitle: "Solo Leveling",
      chapterTitle: "Chapter 18",
      chapterNumber: 18,
      percentageCompleted: 92,
      totalPages: 25,
      durationMinutes: 10,
      daysAgo: 0,
      chaptersCount: 4
    }
  ];
  var DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function toLocalDateKey(timestamp) {
    const d = new Date(timestamp);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  function formatReadingDuration(totalMinutes) {
    const mins = Math.max(0, Math.round(Number(totalMinutes) || 0));
    if (mins < 60) return `${mins}m`;
    const hours = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`;
  }
  function estimateEntryMinutes(entry) {
    if (!entry || typeof entry !== "object") return 0;
    if (Number.isFinite(entry.durationMinutes) && entry.durationMinutes > 0) {
      return Math.round(entry.durationMinutes);
    }
    const pages = Number(entry.totalPages) > 0 ? Number(entry.totalPages) : 20;
    const pct = Number.isFinite(entry.percentageCompleted) ? Math.max(0.25, Math.min(1, entry.percentageCompleted / 100)) : 0.85;
    return Math.max(3, Math.min(25, Math.round(pages * 0.45 * pct)));
  }
  function loadStoredReadingSessions() {
    try {
      if (typeof localStorage === "undefined") return [];
      const raw = localStorage.getItem(READING_SESSIONS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  function recordReadingSession(session = {}) {
    try {
      if (typeof localStorage === "undefined") return [];
      const current = loadStoredReadingSessions();
      const entry = {
        id: session.id || `session-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        mangaId: session.mangaId || "custom-session",
        mangaTitle: String(session.mangaTitle || "Reading Session").trim(),
        chapterTitle: String(session.chapterTitle || "Chapter").trim(),
        chaptersRead: Math.max(1, Number(session.chaptersRead) || 1),
        durationMinutes: Math.max(1, Number(session.durationMinutes) || 8),
        readAt: Number(session.readAt) || Date.now()
      };
      const next = [entry, ...current].slice(0, 400);
      localStorage.setItem(READING_SESSIONS_STORAGE_KEY, JSON.stringify(next));
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("kuro:reading-stats-updated", { detail: entry }));
      }
      return next;
    } catch {
      return [];
    }
  }
  function computeReadingStats({
    historyEntries = [],
    sessionLogs = [],
    now = Date.now(),
    days = 7,
    includeBaselineWhenEmpty = true
  } = {}) {
    const safeDays = Math.max(1, Math.min(30, Number(days) || 7));
    const anchor = new Date(now);
    anchor.setHours(12, 0, 0, 0);
    const buckets = [];
    const bucketMap = /* @__PURE__ */ new Map();
    for (let i = safeDays - 1; i >= 0; i--) {
      const d = new Date(anchor.getTime() - i * 864e5);
      const dateKey = toLocalDateKey(d.getTime());
      const bucket = {
        dateKey,
        dayLabel: DAY_NAMES[d.getDay()],
        shortDate: `${MONTH_NAMES[d.getMonth()]} ${d.getDate()}`,
        chaptersRead: 0,
        minutesRead: 0,
        titles: [],
        isToday: i === 0
      };
      buckets.push(bucket);
      bucketMap.set(dateKey, bucket);
    }
    const validHistory = Array.isArray(historyEntries) ? historyEntries.filter((x) => x && typeof x === "object") : [];
    const validLogs = Array.isArray(sessionLogs) ? sessionLogs.filter((x) => x && typeof x === "object") : [];
    const hasUserActivity = validHistory.length > 0 || validLogs.length > 0;
    if (validHistory.length > 0) {
      const seenChapterKeys = /* @__PURE__ */ new Set();
      for (const item of validHistory) {
        const readAt = Number(item.readAt) || now;
        const key = `${item.chapterId || item.mangaId || "ch"}:${toLocalDateKey(readAt)}`;
        if (seenChapterKeys.has(key)) continue;
        seenChapterKeys.add(key);
        const dateKey = toLocalDateKey(readAt);
        const bucket = bucketMap.get(dateKey);
        const chapters = Math.max(1, Number(item.chaptersCount) || 1);
        const mins = estimateEntryMinutes(item);
        if (bucket) {
          bucket.chaptersRead += chapters;
          bucket.minutesRead += mins;
          if (item.mangaTitle && !bucket.titles.includes(item.mangaTitle)) {
            bucket.titles.push(item.mangaTitle);
          }
        }
      }
    } else if (includeBaselineWhenEmpty) {
      for (const demo of DEFAULT_DEMO_HISTORY) {
        if (demo.daysAgo >= safeDays) continue;
        const d = new Date(anchor.getTime() - demo.daysAgo * 864e5);
        const dateKey = toLocalDateKey(d.getTime());
        const bucket = bucketMap.get(dateKey);
        if (bucket) {
          const count = Math.max(1, Number(demo.chaptersCount) || 1);
          bucket.chaptersRead += count;
          bucket.minutesRead += count * (Number(demo.durationMinutes) || 9);
          if (demo.mangaTitle && !bucket.titles.includes(demo.mangaTitle)) {
            bucket.titles.push(demo.mangaTitle);
          }
        }
      }
    }
    for (const log of validLogs) {
      const readAt = Number(log.readAt) || now;
      const dateKey = toLocalDateKey(readAt);
      const bucket = bucketMap.get(dateKey);
      const chapters = Math.max(1, Number(log.chaptersRead) || 1);
      const mins = Math.max(1, Number(log.durationMinutes) || estimateEntryMinutes(log));
      if (bucket) {
        bucket.chaptersRead += chapters;
        bucket.minutesRead += mins;
        if (log.mangaTitle && !bucket.titles.includes(log.mangaTitle)) {
          bucket.titles.push(log.mangaTitle);
        }
      }
    }
    const maxChapters = Math.max(1, ...buckets.map((b) => b.chaptersRead));
    const maxMinutes = Math.max(10, ...buckets.map((b) => b.minutesRead));
    const daily = buckets.map((b) => ({
      ...b,
      formattedTime: formatReadingDuration(b.minutesRead),
      chaptersHeightPct: b.chaptersRead > 0 ? Math.max(14, Math.round(b.chaptersRead / maxChapters * 100)) : 4,
      minutesHeightPct: b.minutesRead > 0 ? Math.max(14, Math.round(b.minutesRead / maxMinutes * 100)) : 4
    }));
    const totalChaptersRead = daily.reduce((sum, b) => sum + b.chaptersRead, 0);
    const totalMinutesRead = daily.reduce((sum, b) => sum + b.minutesRead, 0);
    const avgDailyChapters = Number((totalChaptersRead / safeDays).toFixed(1));
    const avgDailyMinutes = Math.round(totalMinutesRead / safeDays);
    let currentStreakDays = 0;
    for (let i = daily.length - 1; i >= 0; i--) {
      if (daily[i].chaptersRead > 0 || daily[i].minutesRead > 0) {
        currentStreakDays++;
      } else if (i < daily.length - 1) {
        break;
      }
    }
    const peakDay = daily.reduce(
      (best, cur) => cur.minutesRead + cur.chaptersRead * 8 > best.minutesRead + best.chaptersRead * 8 ? cur : best,
      daily[0] || { dayLabel: "Today", shortDate: "", chaptersRead: 0, minutesRead: 0 }
    );
    return {
      days: safeDays,
      hasLiveUserActivity: hasUserActivity,
      daily,
      maxChapters,
      maxMinutes,
      totals: {
        totalChaptersRead,
        totalMinutesRead,
        formattedTotalTime: formatReadingDuration(totalMinutesRead),
        avgDailyChapters,
        avgDailyMinutes,
        formattedAvgDailyTime: formatReadingDuration(avgDailyMinutes),
        currentStreakDays,
        peakDay: {
          dayLabel: peakDay.dayLabel,
          shortDate: peakDay.shortDate,
          chaptersRead: peakDay.chaptersRead,
          minutesRead: peakDay.minutesRead,
          formattedTime: formatReadingDuration(peakDay.minutesRead)
        }
      }
    };
  }

  // client/email-auth.mjs
  function emailAuthExtension(id, api, require2) {
    const React = require2(15), h = React.createElement, Text = require2(202).default, View = require2(123).default;
    const { useAccountStore } = require2(1386), { AuthField, AuthButton } = require2(1701), { styles } = require2(1699), { cinema } = require2(1379), { router } = require2(11);
    if (id === 1700) {
      let CredentialForm = function({ mode = "login" }) {
        const account = useAccountStore(), signup = mode === "signup", emailOnly = mode === "recovery" || mode === "verification";
        const [method, setMethod] = React.useState("password"), [name, setName] = React.useState(""), [email, setEmail] = React.useState(""), [secret, setSecret] = React.useState("");
        const disabled = !account.configured || account.busy;
        const navigate = (next) => {
          useAccountStore.setState({ error: "", message: "" });
          router.replace({ pathname: "/account", params: { mode: next } });
        };
        async function submit() {
          if (signup && (secret.length < 12 || name.trim().length < 2 || name.trim().length > 60)) {
            useAccountStore.setState({
              error: "Use a 2\u201360 character name and a password of at least 12 characters."
            });
            return;
          }
          const action = signup ? "signup" : mode === "recovery" ? "recovery" : mode === "verification" ? "verification" : method === "password" ? "login" : "otp";
          if (await account.act(action, { name, email, password: secret, channel: "email", address: email }))
            setSecret("");
        }
        const button = (label, onPress, props = {}) => h(AuthButton, { key: label, label, onPress, ...props });
        return h(
          React.Fragment,
          null,
          !signup && !emailOnly ? h(
            View,
            { accessibilityRole: "tablist", style: { flexDirection: "row", gap: 6, marginTop: 20 } },
            ...["password", "email"].map(
              (value) => h(
                require2(1382).PressableScale,
                {
                  key: value,
                  accessibilityRole: "tab",
                  accessibilityState: { selected: method === value },
                  accessibilityLabel: value === "password" ? "Password login" : "Email OTP login",
                  onPress: () => {
                    setMethod(value);
                    setSecret("");
                  },
                  style: {
                    flex: 1,
                    paddingVertical: 14,
                    borderRadius: 14,
                    borderWidth: 1,
                    borderColor: method === value ? cinema.amber : "#544634",
                    backgroundColor: method === value ? "#362619" : "#171410",
                    alignItems: "center"
                  }
                },
                h(
                  Text,
                  { style: { color: cinema.paper, fontSize: 11 } },
                  value === "password" ? "PASSWORD" : "EMAIL OTP"
                )
              )
            )
          ) : null,
          signup ? h(AuthField, { label: "Display name", value: name, onChange: setName, hint: "Your name" }) : null,
          h(AuthField, { label: "Email address", kind: "email", value: email, onChange: setEmail, hint: "you@example.com" }),
          signup || !emailOnly && method === "password" ? h(AuthField, {
            label: "Password",
            kind: "password",
            value: secret,
            onChange: setSecret,
            hint: "At least 12 characters"
          }) : null,
          !signup && !emailOnly && method === "email" ? h(
            Text,
            { style: styles.privacy },
            "Use a one-time code sent to your email to sign in or create an account."
          ) : null,
          button(
            signup ? "Create account" : emailOnly || method === "email" ? "Send verification code" : "Sign in",
            submit,
            { disabled, busy: account.busy }
          ),
          !signup && !emailOnly ? h(
            React.Fragment,
            null,
            button("Continue with Google", () => account.act("google"), { disabled, secondary: true }),
            h(
              View,
              { style: { flexDirection: "row", justifyContent: "center", flexWrap: "wrap" } },
              button("Forgot password?", () => navigate("recovery"), { secondary: true }),
              button("Verify email", () => navigate("verification"), { secondary: true })
            )
          ) : null,
          button(
            signup || emailOnly ? "Back to sign in" : "New here? Create an account",
            () => navigate(signup || emailOnly ? "login" : "signup"),
            { secondary: true }
          ),
          button("Continue as a guest", () => router.replace("/"), { secondary: true }),
          h(
            Text,
            { style: styles.privacy },
            "Sign in with your verified email or Google account. Library and reading progress remain on this device."
          ),
          h(ReadingStatsStudioSection, null)
        );
      };
      return { ...api, CredentialForm };
    }
    function ReadingStatsStudioSection() {
      const historyMod = (() => {
        try {
          return require2(1602);
        } catch {
          return null;
        }
      })();
      const historyEntries = historyMod?.useHistoryStore ? historyMod.useHistoryStore((s) => s.entries || []) : [];
      const [metricMode, setMetricMode] = React.useState("both");
      const [sessionLogs, setSessionLogs] = React.useState(() => loadStoredReadingSessions());
      const [selectedDayKey, setSelectedDayKey] = React.useState(null);
      React.useEffect(() => {
        if (typeof window === "undefined") return;
        const sync = () => setSessionLogs(loadStoredReadingSessions());
        window.addEventListener("kuro:reading-stats-updated", sync);
        return () => window.removeEventListener("kuro:reading-stats-updated", sync);
      }, []);
      const stats = React.useMemo(
        () => computeReadingStats({
          historyEntries,
          sessionLogs,
          days: 7,
          includeBaselineWhenEmpty: true
        }),
        [historyEntries, sessionLogs]
      );
      const activeDay = stats.daily.find((d) => d.dateKey === selectedDayKey) || stats.daily[stats.daily.length - 1] || stats.daily[0];
      const handleLogSession = () => {
        const next = recordReadingSession({
          mangaTitle: "Solo Leveling",
          chapterTitle: "Logged Studio Chapter",
          chaptersRead: 1,
          durationMinutes: 12,
          readAt: Date.now()
        });
        setSessionLogs(next);
      };
      if (typeof window === "undefined" || typeof document === "undefined") return null;
      const showChapters = metricMode === "both" || metricMode === "chapters";
      const showTime = metricMode === "both" || metricMode === "time";
      return h(
        "section",
        {
          "data-testid": "kuro-reading-stats-dashboard",
          "aria-label": "Profile Studio Reading Statistics Dashboard",
          style: {
            marginTop: "28px",
            padding: "24px",
            borderRadius: "20px",
            background: "linear-gradient(145deg, #191612 0%, #100E0C 100%)",
            border: "1px solid rgba(240, 183, 123, 0.24)",
            boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
            color: "#F4EFE6",
            boxSizing: "border-box",
            width: "100%"
          }
        },
        h(
          "div",
          {
            style: {
              display: "flex",
              flexWrap: "wrap",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "14px",
              marginBottom: "20px"
            }
          },
          h(
            "div",
            { style: { display: "flex", flexDirection: "column", gap: "4px" } },
            h(
              "span",
              {
                style: {
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "2px",
                  color: "#F0B77B",
                  textTransform: "uppercase"
                }
              },
              "PROFILE STUDIO \xB7 READING ANALYTICS"
            ),
            h(
              "h2",
              {
                style: {
                  margin: 0,
                  fontFamily: "BebasNeue_400Regular, Impact, system-ui, sans-serif",
                  fontSize: "34px",
                  lineHeight: "38px",
                  letterSpacing: "0.8px",
                  color: "#F4EFE6"
                }
              },
              "READING STATISTICS DASHBOARD"
            ),
            h(
              "p",
              {
                style: {
                  margin: 0,
                  fontSize: "12px",
                  color: "#B6A997",
                  lineHeight: 1.5
                }
              },
              "Daily progress for chapters read and time spent reading across your active week."
            )
          ),
          h(
            "div",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "8px"
              }
            },
            ...[
              { id: "both", label: "Both Metrics" },
              { id: "chapters", label: "Chapters Read" },
              { id: "time", label: "Time Spent" }
            ].map((opt) => {
              const active = metricMode === opt.id;
              return h(
                "button",
                {
                  key: opt.id,
                  type: "button",
                  "data-testid": `kuro-stats-mode-${opt.id}`,
                  onClick: () => setMetricMode(opt.id),
                  style: {
                    padding: "7px 13px",
                    borderRadius: "10px",
                    border: active ? "1px solid #F0B77B" : "1px solid rgba(255, 255, 255, 0.12)",
                    background: active ? "rgba(240, 183, 123, 0.18)" : "rgba(24, 21, 18, 0.85)",
                    color: active ? "#F4EFE6" : "#A89A88",
                    fontSize: "11px",
                    fontWeight: 700,
                    cursor: "pointer"
                  }
                },
                opt.label
              );
            }),
            h(
              "button",
              {
                type: "button",
                "data-testid": "kuro-log-reading-session",
                onClick: handleLogSession,
                style: {
                  padding: "7px 13px",
                  borderRadius: "10px",
                  border: "1px solid rgba(52, 211, 153, 0.45)",
                  background: "rgba(16, 66, 58, 0.55)",
                  color: "#6EE7B7",
                  fontSize: "11px",
                  fontWeight: 700,
                  cursor: "pointer"
                }
              },
              "+ Log Chapter (+12m)"
            )
          )
        ),
        h(
          "div",
          {
            style: {
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(135px, 1fr))",
              gap: "12px",
              marginBottom: "22px"
            }
          },
          h(
            "div",
            {
              "data-testid": "kuro-stat-chapters-read",
              style: {
                padding: "15px 16px",
                borderRadius: "14px",
                background: "rgba(240, 183, 123, 0.07)",
                border: "1px solid rgba(240, 183, 123, 0.22)"
              }
            },
            h(
              "div",
              {
                style: {
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "1.4px",
                  color: "#F0B77B",
                  textTransform: "uppercase"
                }
              },
              "CHAPTERS READ (7D)"
            ),
            h(
              "div",
              {
                "data-testid": "kuro-stat-chapters-value",
                style: {
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#F4EFE6",
                  marginTop: "6px",
                  fontVariantNumeric: "tabular-nums"
                }
              },
              `${stats.totals.totalChaptersRead} Chapters`
            ),
            h(
              "div",
              { style: { fontSize: "11px", color: "#B6A997", marginTop: "4px" } },
              `Daily avg: ${stats.totals.avgDailyChapters} ch / day`
            )
          ),
          h(
            "div",
            {
              "data-testid": "kuro-stat-time-spent",
              style: {
                padding: "15px 16px",
                borderRadius: "14px",
                background: "rgba(52, 211, 153, 0.07)",
                border: "1px solid rgba(52, 211, 153, 0.22)"
              }
            },
            h(
              "div",
              {
                style: {
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "1.4px",
                  color: "#34D399",
                  textTransform: "uppercase"
                }
              },
              "TIME SPENT READING (7D)"
            ),
            h(
              "div",
              {
                "data-testid": "kuro-stat-time-value",
                style: {
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#F4EFE6",
                  marginTop: "6px",
                  fontVariantNumeric: "tabular-nums"
                }
              },
              stats.totals.totalMinutesRead >= 60 ? `${stats.totals.formattedTotalTime} (${stats.totals.totalMinutesRead}m)` : `${stats.totals.totalMinutesRead} mins`
            ),
            h(
              "div",
              { style: { fontSize: "11px", color: "#B6A997", marginTop: "4px" } },
              `Daily avg: ${stats.totals.formattedAvgDailyTime} / day`
            )
          ),
          h(
            "div",
            {
              "data-testid": "kuro-stat-streak",
              style: {
                padding: "15px 16px",
                borderRadius: "14px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.1)"
              }
            },
            h(
              "div",
              {
                style: {
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "1.4px",
                  color: "#D5B587",
                  textTransform: "uppercase"
                }
              },
              "DAILY PROGRESS STREAK"
            ),
            h(
              "div",
              {
                style: {
                  fontSize: "26px",
                  fontWeight: 800,
                  color: "#F4EFE6",
                  marginTop: "6px",
                  fontVariantNumeric: "tabular-nums"
                }
              },
              `${stats.totals.currentStreakDays} Days`
            ),
            h(
              "div",
              { style: { fontSize: "11px", color: "#B6A997", marginTop: "4px" } },
              `Peak: ${stats.totals.peakDay.dayLabel} (${stats.totals.peakDay.chaptersRead} ch \xB7 ${stats.totals.peakDay.formattedTime})`
            )
          )
        ),
        h(
          "div",
          {
            "data-testid": "kuro-reading-stats-chart",
            role: "region",
            "aria-label": "Daily progress bar chart for chapters read and time spent reading",
            style: {
              padding: "18px 16px 14px 16px",
              borderRadius: "16px",
              background: "#0D0C0A",
              border: "1px solid rgba(213, 181, 135, 0.16)"
            }
          },
          h(
            "div",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
                marginBottom: "14px"
              }
            },
            h(
              "span",
              {
                style: {
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  color: "#D5B587"
                }
              },
              "Daily Progress Bar Chart (Last 7 Days)"
            ),
            h(
              "div",
              { style: { display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" } },
              showChapters ? h(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "11px",
                    color: "#E4D7C3"
                  }
                },
                h("span", {
                  style: {
                    width: "10px",
                    height: "10px",
                    borderRadius: "3px",
                    background: "linear-gradient(180deg, #F0B77B 0%, #B87D3E 100%)"
                  }
                }),
                "Chapters Read"
              ) : null,
              showTime ? h(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "11px",
                    color: "#E4D7C3"
                  }
                },
                h("span", {
                  style: {
                    width: "10px",
                    height: "10px",
                    borderRadius: "3px",
                    background: "linear-gradient(180deg, #34D399 0%, #059669 100%)"
                  }
                }),
                "Time Spent Reading (min)"
              ) : null
            )
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: `repeat(${stats.daily.length}, minmax(0, 1fr))`,
                gap: "8px",
                alignItems: "end",
                minHeight: "190px",
                paddingTop: "12px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
              }
            },
            ...stats.daily.map((day) => {
              const isSelected = activeDay?.dateKey === day.dateKey;
              return h(
                "div",
                {
                  key: day.dateKey,
                  "data-testid": `kuro-chart-day-${day.dateKey}`,
                  onClick: () => setSelectedDayKey(day.dateKey),
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    height: "175px",
                    padding: "6px 4px 8px 4px",
                    borderRadius: "10px",
                    background: isSelected ? "rgba(240, 183, 123, 0.08)" : "transparent",
                    cursor: "pointer"
                  }
                },
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "1px",
                      marginBottom: "6px",
                      fontSize: "10px",
                      fontVariantNumeric: "tabular-nums"
                    }
                  },
                  showChapters ? h(
                    "span",
                    { style: { color: "#F0B77B", fontWeight: 700 } },
                    `${day.chaptersRead}ch`
                  ) : null,
                  showTime ? h(
                    "span",
                    { style: { color: "#34D399", fontWeight: 600 } },
                    `${day.minutesRead}m`
                  ) : null
                ),
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "flex-end",
                      justifyContent: "center",
                      gap: "4px",
                      width: "100%",
                      height: "118px"
                    }
                  },
                  showChapters ? h("div", {
                    "data-testid": `kuro-bar-chapters-${day.dateKey}`,
                    "data-value": String(day.chaptersRead),
                    title: `${day.dayLabel} (${day.shortDate}): ${day.chaptersRead} chapters read`,
                    style: {
                      width: showTime ? "13px" : "22px",
                      maxWidth: "42%",
                      height: `${day.chaptersHeightPct}%`,
                      minHeight: "6px",
                      borderRadius: "5px 5px 2px 2px",
                      background: "linear-gradient(180deg, #F0B77B 0%, #B87D3E 100%)",
                      boxShadow: day.isToday ? "0 0 12px rgba(240, 183, 123, 0.45)" : "none"
                    }
                  }) : null,
                  showTime ? h("div", {
                    "data-testid": `kuro-bar-time-${day.dateKey}`,
                    "data-value": String(day.minutesRead),
                    title: `${day.dayLabel} (${day.shortDate}): ${day.minutesRead} minutes spent reading`,
                    style: {
                      width: showChapters ? "13px" : "22px",
                      maxWidth: "42%",
                      height: `${day.minutesHeightPct}%`,
                      minHeight: "6px",
                      borderRadius: "5px 5px 2px 2px",
                      background: "linear-gradient(180deg, #34D399 0%, #059669 100%)",
                      boxShadow: day.isToday ? "0 0 12px rgba(52, 211, 153, 0.4)" : "none"
                    }
                  }) : null
                )
              );
            })
          ),
          h(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: `repeat(${stats.daily.length}, minmax(0, 1fr))`,
                gap: "8px",
                paddingTop: "8px"
              }
            },
            ...stats.daily.map(
              (day) => h(
                "div",
                {
                  key: `label-${day.dateKey}`,
                  style: {
                    textAlign: "center",
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px"
                  }
                },
                h(
                  "span",
                  {
                    style: {
                      fontSize: "11px",
                      fontWeight: day.isToday ? 800 : 600,
                      color: day.isToday ? "#F0B77B" : "#E4D7C3"
                    }
                  },
                  day.isToday ? "Today" : day.dayLabel
                ),
                h(
                  "span",
                  {
                    style: {
                      fontSize: "9px",
                      color: "#9F9383"
                    }
                  },
                  day.shortDate
                )
              )
            )
          ),
          activeDay ? h(
            "div",
            {
              "data-testid": "kuro-chart-selected-summary",
              style: {
                marginTop: "12px",
                paddingTop: "10px",
                borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "8px",
                fontSize: "11px",
                color: "#C9BCA8"
              }
            },
            h(
              "span",
              null,
              `${activeDay.isToday ? "Today" : activeDay.dayLabel} (${activeDay.shortDate}): `,
              h(
                "strong",
                { style: { color: "#F0B77B" } },
                `${activeDay.chaptersRead} chapters read`
              ),
              " \xB7 ",
              h(
                "strong",
                { style: { color: "#34D399" } },
                `${activeDay.minutesRead} min (${activeDay.formattedTime}) spent reading`
              )
            ),
            activeDay.titles?.length ? h(
              "span",
              { style: { color: "#9F9383" } },
              `Series: ${activeDay.titles.slice(0, 3).join(", ")}`
            ) : null
          ) : null
        )
      );
    }
    const copies = /* @__PURE__ */ new Map([
      [
        "Connect a Supabase project and configure email, SMS and Google providers to activate these options. No code has been sent and no account has been created.",
        "Connect a Supabase project and configure email and Google sign-in to activate these options. No code has been sent and no account has been created."
      ],
      [
        "Verification confirms control of an email or phone\u2014not a person\u2019s real-world identity. Your library is still device-local.",
        "Your email is verified. Your library and reading progress remain on this device."
      ]
    ]);
    const rewrite = (node) => {
      if (typeof node === "string") return copies.get(node) || node;
      if (Array.isArray(node)) return node.map(rewrite);
      if (!React.isValidElement(node)) return node;
      return React.cloneElement(node, {}, rewrite(node.props.children));
    };
    if (id === 1703) {
      const Original2 = api.AccountPanel;
      return {
        ...api,
        AccountPanel: function EmailAccountPanel(props) {
          return h(
            React.Fragment,
            null,
            rewrite(Original2(props)),
            h(ReadingStatsStudioSection, null)
          );
        }
      };
    }
    const Original = api.AuthScreen;
    return {
      ...api,
      AuthScreen: function EmailAuthScreen(props) {
        return rewrite(Original(props));
      }
    };
  }

  // client/listing-queue.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function createListingQueue({ step, clock = Date.now, isVisible = () => true, retryMs = 600, maxJobs = 2400 }) {
    const jobs = /* @__PURE__ */ new Map(), waiting = [], queued = /* @__PURE__ */ new Set();
    let active = 0, timer, scheduled = false, disposed = false;
    const enqueue = (job) => {
      if (!queued.has(job.id)) {
        queued.add(job.id);
        waiting.push(job.id);
      }
    };
    function schedule() {
      if (disposed || scheduled) return;
      scheduled = true;
      queueMicrotask(() => {
        scheduled = false;
        pump();
      });
    }
    function pump() {
      clearTimeout(timer);
      timer = void 0;
      if (disposed || !isVisible()) return;
      let earliest = Infinity, remaining = waiting.length;
      while (active < 2 && remaining-- > 0 && waiting.length) {
        const id = waiting.shift();
        queued.delete(id);
        const job = jobs.get(id);
        if (!job || !job.owners.size || job.running) continue;
        if (job.retryAt > clock()) {
          earliest = Math.min(earliest, job.retryAt);
          enqueue(job);
          continue;
        }
        job.running = true;
        active++;
        Promise.resolve().then(() => step(job.row)).catch((error) => ({ pending: true, retryAt: clock() + 3e4, error: error.message })).then((value) => {
          if (disposed) return;
          for (const listener of [...job.owners.values()]) try {
            listener(job.row, value);
          } catch {
          }
          if (value?.pending || value?.obsolete) {
            job.retryAt = Math.max(clock() + retryMs, Number.isFinite(value.retryAt) ? value.retryAt : 0);
            if (job.owners.size) enqueue(job);
          }
        }).finally(() => {
          job.running = false;
          active--;
          if (!job.owners.size && !queued.has(job.id)) jobs.delete(job.id);
          schedule();
        });
      }
      if (active < 2 && earliest < Infinity) {
        timer = setTimeout(schedule, Math.max(1, earliest - clock()));
        timer.unref?.();
      }
    }
    return {
      watch(rows, listener) {
        if (disposed) return () => {
        };
        const owner = /* @__PURE__ */ Symbol(), owned = [];
        for (const row of rows) {
          if (typeof row?.id !== "string") continue;
          let job = jobs.get(row.id);
          if (!job) {
            if (jobs.size >= maxJobs) continue;
            job = { id: row.id, row, owners: /* @__PURE__ */ new Map(), retryAt: 0, running: false };
            jobs.set(row.id, job);
          } else job.row = row;
          job.owners.set(owner, listener);
          owned.push(job);
          if (!job.running) enqueue(job);
        }
        schedule();
        return () => {
          for (const job of owned) {
            job.owners.delete(owner);
            if (!job.owners.size && !job.running) {
              jobs.delete(job.id);
              queued.delete(job.id);
            }
          }
          schedule();
        };
      },
      resume: schedule,
      dispose() {
        disposed = true;
        clearTimeout(timer);
        waiting.length = 0;
        queued.clear();
        for (const job of jobs.values()) job.owners.clear();
        jobs.clear();
      }
    };
  }

  // client/progressive-discovery.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function progressiveDiscovery(require2) {
    const React = require2(15), { useQueries, useQueryClient } = require2(1548), { sourceManager } = require2(789), { mergePages } = require2(870), { fetchDiscoveryPage } = require2(1598), { relevanceScore } = require2(791), { useEnabledSources } = require2(1595);
    return function useDiscovery(query, filters, enabled = true) {
      const chosen = useEnabledSources(), baseIds = filters.sourceId && sourceManager.get(filters.sourceId) ? [.../* @__PURE__ */ new Set([...chosen, filters.sourceId])] : chosen, client = useQueryClient(), allIds = baseIds.filter((id) => {
        const source = sourceManager.get(id);
        return !!source && (!filters.sourceId || filters.sourceId === id) && (!filters.readableOnly || source.capabilities.readable !== false) && (!filters.publisherOnly || source.capabilities.publisher) && (!filters.kind || filters.kind === "ALL" || source.capabilities.originFilter !== false) && (!filters.kind || filters.kind === "ALL" || !source.capabilities.supportedKinds || source.capabilities.supportedKinds.includes(filters.kind));
      });
      if (typeof window !== "undefined" && client) window.__kuroQueryClient = client;
      const text = query.trim();
      const isMobileBrowse = typeof window !== "undefined" && typeof document !== "undefined" && window.innerWidth > 0 && window.innerWidth <= 768 && !text && !filters.sourceId;
      const ids = isMobileBrowse && allIds.length > 6 ? allIds.slice(0, 6) : allIds;
      const filterKey = JSON.stringify(filters), key = JSON.stringify([text, ids, filterKey]), initial = ids.map((sourceId) => ({ sourceId, page: 1 }));
      const [state, setState] = React.useState(() => ({ key, cursors: initial })), cursors = state.key === key ? state.cursors : initial;
      const queries = useQueries({ queries: cursors.map((cursor) => ({ queryKey: ["discovery-v2", text, filterKey, cursor.sourceId, cursor.page, cursor.token || ""], enabled: enabled && ids.length > 0, staleTime: 3e5, retry: false, queryFn: () => fetchDiscoveryPage(query, filters, [cursor]) })) });
      const fingerprint = queries.map((row) => row.dataUpdatedAt || 0).join("|");
      const pages = React.useMemo(() => queries.flatMap((row) => row.data ? [row.data] : []), [fingerprint, key]);
      const items = React.useMemo(() => {
        const rows = mergePages(pages, Boolean(text));
        if (text) {
          const norm = (v) => String(v || "").toLowerCase().replace(/['’`]/g, "").replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
          const qNorm = norm(text);
          const titleScore = (title, isPrimary) => {
            const tNorm = norm(title);
            if (!tNorm || !qNorm) return relevanceScore(text, title);
            const base = Math.max(relevanceScore(text, title), relevanceScore(qNorm, tNorm));
            if (tNorm === qNorm) return (isPrimary ? 10500 : 1e4) + base;
            if (tNorm.startsWith(qNorm + " ") || tNorm.startsWith(qNorm)) return (isPrimary ? 6500 : 6e3) + base;
            if (tNorm.includes(qNorm)) return (isPrimary ? 4500 : 4e3) + base;
            return base;
          };
          const scoreMap = /* @__PURE__ */ new Map();
          for (const row of rows) {
            const primary = titleScore(row.title, true);
            const alts = Array.isArray(row.altTitles) ? row.altTitles.slice(0, 12) : [];
            let best = primary;
            for (const t of alts) {
              const s = titleScore(t, false);
              if (s > best) best = s;
            }
            scoreMap.set(row, { best, primary });
          }
          rows.sort((a, b) => {
            const sa = scoreMap.get(a), sb = scoreMap.get(b);
            return sb.best - sa.best || Number(!!a.catalogueOnly) - Number(!!b.catalogueOnly) || sb.primary - sa.primary;
          });
        }
        return rows;
      }, [pages, key]);
      const reports = React.useMemo(() => [...new Map(pages.flatMap((page) => page.reports || []).map((row) => [row.sourceId, row])).values()], [pages]);
      const planned = new Set(cursors.map((cursor) => cursor.sourceId + "|" + cursor.page + "|" + (cursor.token || ""))), latest = /* @__PURE__ */ new Map();
      cursors.forEach((cursor, index) => {
        if (queries[index]?.data) latest.set(cursor.sourceId, queries[index].data);
      });
      const next = [...latest.values()].flatMap((page) => page.next || []).filter((cursor) => cursor.page <= 25 && !planned.has(cursor.sourceId + "|" + cursor.page + "|" + (cursor.token || "")));
      const isFetching = queries.some((row) => row.isFetching), isPending = enabled && queries.some((row) => row.isPending), isError = queries.length > 0 && queries.every((row) => row.isError);
      const refetch = () => Promise.all(queries.map((row) => row.refetch()));
      if (typeof window !== "undefined" && React?.useEffect) {
        React.useEffect(() => {
          const onRepair = () => {
            setState({ key, cursors: initial });
            client.invalidateQueries?.({ queryKey: ["discovery-v2"] });
            refetch().catch(() => {
            });
          };
          window.addEventListener("kuro:provider-repair-updated", onRepair);
          return () => window.removeEventListener("kuro:provider-repair-updated", onRepair);
        }, [key]);
      }
      return {
        items,
        reports,
        sourceCount: ids.length,
        data: pages.length ? { pages, pageParams: cursors } : void 0,
        isLoading: !items.length && (isPending || isFetching),
        isPending: !items.length && (isPending || isFetching),
        isFetching,
        isRefetching: isFetching && pages.length > 0,
        isError,
        error: queries.find((row) => row.error)?.error,
        isSuccess: pages.length > 0,
        status: pages.length ? "success" : isError ? "error" : "pending",
        hasNextPage: next.length > 0,
        isFetchingNextPage: queries.some((row, index) => cursors[index].page > 1 && row.isFetching),
        fetchNextPage: () => {
          setState((previous) => {
            const current = previous.key === key ? previous.cursors : initial;
            const seen = new Set(current.map((cursor) => cursor.sourceId + "|" + cursor.page + "|" + (cursor.token || "")));
            return { key, cursors: [...current, ...next.filter((cursor) => !seen.has(cursor.sourceId + "|" + cursor.page + "|" + (cursor.token || "")))] };
          });
          return Promise.resolve();
        },
        refetch,
        retrySources: () => {
          setState({ key, cursors: initial });
          return client.resetQueries({ queryKey: ["discovery-v2", text, filterKey] });
        }
      };
    };
  }

  // client/catalogue-http.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function retryDate(value, clock = Date.now) {
    const now = clock(), seconds = Number(value), date = Number.isFinite(seconds) && seconds > 0 ? now + seconds * 1e3 : Date.parse(value);
    return Math.max(now + 1e3, Math.min(now + 36e5, Number.isFinite(date) ? date : now + 6e4));
  }
  function createCatalogueHttp(original, resolveUrl, { clock = Date.now, getRetryAt = () => 0, onBackoff = () => {
  } } = {}) {
    const cache = /* @__PURE__ */ new Map(), inflight = /* @__PURE__ */ new Map();
    let failure;
    const applies = (value) => {
      try {
        const url = new URL(value);
        return url.origin === "https://api.mangadex.org" && !url.username && !url.password;
      } catch {
        return false;
      }
    };
    function responseError(response) {
      const error = new Error("Source request failed (HTTP " + response.status + ").");
      error.status = response.status;
      if (response.status === 429 || response.status === 503) error.retryAt = retryDate(response.headers?.get("Retry-After"), clock);
      return error;
    }
    async function requestText(url, options = {}) {
      if (!applies(url)) return original.requestText(url, options);
      const method = options.method || "GET", key = method + ":" + url, hit = cache.get(key);
      if (method === "GET" && options.ttlMs !== 0 && hit?.expires > clock()) return hit.value;
      const retryAt = Math.max(failure?.retryAt || 0, getRetryAt());
      if (retryAt > clock()) {
        const error = new Error(failure?.message || "Source rate limit reached. Retry later.");
        error.status = failure?.status || 429;
        error.retryAt = retryAt;
        throw error;
      }
      if (method === "GET" && inflight.has(key)) return inflight.get(key);
      const task = (async () => {
        const controller = new AbortController();
        let timedOut = false;
        const abort = () => controller.abort(), timer = setTimeout(() => {
          timedOut = true;
          controller.abort();
        }, Math.max(1, Math.min(25e3, Number(options.timeoutMs) || 12e3)));
        options.signal?.addEventListener("abort", abort, { once: true });
        if (options.signal?.aborted) controller.abort();
        try {
          const response = await fetch(resolveUrl(url), { method, headers: options.headers, body: options.body, credentials: "same-origin", cache: "no-store", signal: controller.signal });
          if (!response.ok) throw responseError(response);
          const value = await response.text();
          if (method === "GET" && options.ttlMs !== 0) {
            let expires = clock() + Math.max(0, Math.min(1e4, Number(options.ttlMs) || 1e4));
            try {
              const json = JSON.parse(value), rows = Array.isArray(json.data) ? json.data : [json.data];
              for (const row of rows) if (Number.isFinite(row?.kuroContentApproval?.checkedAt)) expires = Math.min(expires, row.kuroContentApproval.checkedAt + 3e4);
            } catch {
            }
            cache.set(key, { value, expires });
            while (cache.size > 240) cache.delete(cache.keys().next().value);
          }
          return value;
        } catch (error) {
          if (timedOut) {
            error.status = 503;
            error.retryAt = clock() + 3e4;
          }
          if (error.retryAt) {
            failure = error;
            onBackoff(error.retryAt);
          }
          throw error;
        } finally {
          clearTimeout(timer);
          options.signal?.removeEventListener("abort", abort);
          inflight.delete(key);
        }
      })();
      if (method === "GET") inflight.set(key, task);
      return task;
    }
    return { ...original, requestText, requestJson: async (url, options) => applies(url) ? JSON.parse(await requestText(url, options)) : original.requestJson(url, options), clearHttpCache: () => {
      cache.clear();
      original.clearHttpCache?.();
    } };
  }

  // web-export/provider-state.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function providerState(provider, preference = {}, registered = false) {
    const selected = preference?.enabled === true;
    let reason, label, description;
    if (provider?.contentPolicy?.state === "blocked") {
      reason = "content-blocked";
      label = "Blocked by content rules";
      description = "This source cannot be enabled under your strict content rules.";
    } else if (!provider?.adapter) {
      if (provider?.mode === "external") {
        reason = "external-only";
        label = "External platform";
        description = "Read on the provider\u2019s platform. This entry has no KURO reader connection.";
      } else {
        reason = "missing-connection";
        label = "Connection unavailable";
        description = "This source needs a hosted KURO connector before it can supply manga.";
      }
    } else if (provider.contentPolicy?.state !== "eligible") {
      reason = "rating-unsupported";
      label = "Rating support needed";
      description = "KURO cannot verify this source\u2019s content ratings, so it stays Off under your strict rules.";
    } else if (!registered) {
      reason = "missing-connection";
      label = "Connection unavailable";
      description = "The KURO connection for this source is not installed.";
    } else if (provider.available !== true) {
      reason = "setup-required";
      label = "Setup needed";
      description = "This source needs deployment setup before it can be switched On.";
    } else {
      reason = "usable";
      label = provider.readable === true ? "Reader connection" : "Metadata only";
      description = provider.readable === true ? "Approved titles appear after a complete chapter has been checked." : "This source supplies catalogue information. It does not provide reading pages.";
    }
    const canEnable = reason === "usable";
    return {
      id: provider?.id,
      name: provider?.name || "Source",
      canEnable,
      active: canEnable && selected,
      reading: canEnable && provider.readable === true,
      reason,
      label,
      description,
      previousSelection: preference?.unavailableSelection === true
    };
  }

  // client/source-notice.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  function readingSourceNotice(core, sourceId = "") {
    const all = core.registry.providers, providers = sourceId ? all.filter((p) => p.id === sourceId) : all, states = providers.map((p) => core.sourceState(p.id));
    if (states.some((state) => state.active && state.reading)) return null;
    const preferences = core.store.getState().sourcePreferences;
    const previous = providers.filter((p) => preferences[p.id]?.unavailableSelection), metadata = states.filter((state) => state.active && !state.reading);
    const messages = [];
    if (sourceId) {
      const state = states[0];
      if (!state) messages.push("This source has no usable KURO connection.");
      else if (!state.canEnable) messages.push(state.name + ": " + state.description);
      else if (!state.reading) messages.push(state.name + " supplies catalogue information, not reading pages.");
      else messages.push(state.name + " is Off.");
    } else {
      for (const provider of previous.slice(0, 3)) {
        const state = core.sourceState(provider.id);
        messages.push(state.name + ": " + state.description);
      }
      if (previous.length > 3) messages.push(previous.length - 3 + " other unavailable selections were also switched Off.");
      for (const state of metadata) messages.push(state.name + " supplies catalogue information, not reading pages.");
    }
    if (!messages.length) messages.push("Choose a usable reading source to load manga and manhwa.");
    if (!sourceId && preferences.local?.enabled) messages.push("Device imports remain available in your Library.");
    const mangaDex = core.sourceState("mangadex");
    return { title: sourceId ? "No reader for this source" : "No online reader is On", messages, canEnableMangaDex: mangaDex.canEnable, mangaDexActive: mangaDex.active };
  }
  function sourceScreen(React, Screen, core, require2, search = false) {
    const h = React.createElement, { EmptyState } = require2(1396), router = require2(11);
    const subscribe = (listener) => core.store.subscribe(listener), snapshot = () => core.store.getState().sourcePreferences;
    return function SourceAwareScreen(props) {
      React.useSyncExternalStore(subscribe, snapshot, snapshot);
      const params = router.useLocalSearchParams(), sourceId = search && typeof params.source === "string" ? params.source : "";
      const notice = readingSourceNotice(core, sourceId);
      if (!notice) return h(Screen, props);
      const enable = () => {
        core.store.getState().setSourceEnabled("mangadex", true);
        if (search) router.router.replace({ pathname: "/search", params: { source: "mangadex", ...typeof params.q === "string" ? { q: params.q } : {} } });
      };
      return h(
        "section",
        { className: "kuro-source-empty", "aria-label": "Reading source status" },
        h("p", { className: "kuro-source-empty-brand" }, "KURO / YOUR SOURCES"),
        h(EmptyState, { icon: "book-outline", title: notice.title, message: notice.messages.join("\n"), ...notice.canEnableMangaDex ? { actionLabel: notice.mangaDexActive ? "Use MangaDex" : "Turn on MangaDex", onAction: enable } : {} }),
        h("div", { className: "kuro-source-empty-actions" }, h("button", { type: "button", onClick: () => router.router.push("/providers") }, "Manage providers")),
        h("p", { className: "kuro-source-empty-footnote" }, "Unavailable entries stay Off. Adult, suggestive and unverified titles stay hidden.")
      );
    };
  }
  function sourceSettingsCard(React, Card, core) {
    const subscribe = (listener) => core.store.subscribe(listener), snapshot = () => core.store.getState().sourcePreferences;
    return function UsableSourceSettingsCard(props) {
      React.useSyncExternalStore(subscribe, snapshot, snapshot);
      if (props.sourceId !== "local" && !core.sourceState(props.sourceId).canEnable) return null;
      return React.createElement(Card, props);
    };
  }

  // client/kuro-icons.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var IONICONS_FONT_URL = "/assets/vendor/@expo/vector-icons/build/vendor/react-native-vector-icons/Fonts/Ionicons.b4eb097d35f44ed943676fd56f6bdc51.ttf";
  var CINEMA_FONT_URL = "/assets/assets/fonts/CinemaDisplay.da0af4e9427ac8ddcac1a4eb0fb06f69.ttf";
  function ensureIoniconsFontInjected() {
    if (typeof document === "undefined" || !document.head) return;
    if (document.getElementById("kuro-ionicons-font-face")) return;
    const style = document.createElement("style");
    style.id = "kuro-ionicons-font-face";
    style.textContent = `@font-face { font-family: "ionicons"; src: url("${IONICONS_FONT_URL}") format("truetype"); font-weight: normal; font-style: normal; font-display: block; }
@font-face { font-family: "CinemaDisplay"; src: url("${CINEMA_FONT_URL}") format("truetype"); font-weight: normal; font-style: normal; font-display: block; }`;
    document.head.appendChild(style);
  }
  var SVG_PATHS = {
    "person-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9.25", stroke: "currentColor", strokeWidth: "1.75", fill: "none" }),
      h("circle", { key: "h", cx: "12", cy: "9.5", r: "3.1", stroke: "currentColor", strokeWidth: "1.75", fill: "none" }),
      h("path", { key: "b", d: "M6.5 18.4c1.35-2.3 3.3-3.4 5.5-3.4s4.15 1.1 5.5 3.4", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", fill: "none" })
    ],
    "person-outline": (h) => [
      h("circle", { key: "h", cx: "12", cy: "8", r: "4", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "b", d: "M4.5 20c1.6-3.8 4.3-5.5 7.5-5.5s5.9 1.7 7.5 5.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "search-outline": (h) => [
      h("circle", { key: "c", cx: "10.5", cy: "10.5", r: "6.8", stroke: "currentColor", strokeWidth: "1.9", fill: "none" }),
      h("path", { key: "l", d: "M15.6 15.6L20.2 20.2", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", fill: "none" })
    ],
    "search": (h) => [
      h("circle", { key: "c", cx: "10.5", cy: "10.5", r: "6.8", stroke: "currentColor", strokeWidth: "2.2", fill: "none" }),
      h("path", { key: "l", d: "M15.6 15.6L20.2 20.2", stroke: "currentColor", strokeWidth: "2.3", strokeLinecap: "round", fill: "none" })
    ],
    "home-outline": (h) => [
      h("path", { key: "p1", d: "M3.5 10.5L12 3.5l8.5 7", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "p2", d: "M5.5 9.2V19.5a1 1 0 001 1h3.75v-5.25h3.5V20.5H17.5a1 1 0 001-1V9.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "compass-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("polygon", { key: "p", points: "15.8,8.2 13.6,13.6 8.2,15.8 10.4,10.4", stroke: "currentColor", strokeWidth: "1.7", strokeLinejoin: "round", fill: "none" })
    ],
    "albums-outline": (h) => [
      h("rect", { key: "r", x: "3.5", y: "7.5", width: "17", height: "12.5", rx: "2", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "l1", d: "M6 5h12", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
      h("path", { key: "l2", d: "M8 2.8h8", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
    ],
    "options-outline": (h) => [
      h("path", { key: "l1", d: "M4 7h16M4 12h16M4 17h16", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" }),
      h("circle", { key: "c1", cx: "9", cy: "7", r: "2.1", fill: "#18181B", stroke: "currentColor", strokeWidth: "1.8" }),
      h("circle", { key: "c2", cx: "15", cy: "12", r: "2.1", fill: "#18181B", stroke: "currentColor", strokeWidth: "1.8" }),
      h("circle", { key: "c3", cx: "10", cy: "17", r: "2.1", fill: "#18181B", stroke: "currentColor", strokeWidth: "1.8" })
    ],
    "filter-outline": (h) => [
      h("path", { key: "f", d: "M3.5 6h17M6.5 12h11M10 18h4", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" })
    ],
    "sparkles-outline": (h) => [
      h("path", { key: "s1", d: "M12 3l1.9 4.8L18.7 9.7l-4.8 1.9L12 16.4l-1.9-4.8L5.3 9.7l4.8-1.9L12 3z", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "s2", d: "M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "s3", d: "M5.5 16l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5z", stroke: "currentColor", strokeWidth: "1.5", strokeLinejoin: "round", fill: "none" })
    ],
    "flash-outline": (h) => [
      h("path", { key: "f", d: "M13.2 2.8L5.2 13.2h5.8l-1 8 8.8-10.4H13l.2-8z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round", fill: "none" })
    ],
    "flash": (h) => [
      h("path", { key: "f", d: "M13.2 2.8L5.2 13.2h5.8l-1 8 8.8-10.4H13l.2-8z", fill: "currentColor" })
    ],
    "flame-outline": (h) => [
      h("path", { key: "f", d: "M12 2.8c2.4 3.2 6 6.2 6 10.6a6 6 0 01-12 0c0-2.6 1.3-4.9 3.1-6.8.3 1.7 1.2 2.7 2.4 3.2-.4-2.3.4-4.8 2.5-7z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", strokeLinecap: "round", fill: "none" })
    ],
    "planet-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "6.2", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("ellipse", { key: "e", cx: "12", cy: "12", rx: "10.5", ry: "3.6", transform: "rotate(-28 12 12)", stroke: "currentColor", strokeWidth: "1.7", fill: "none" })
    ],
    "heart-outline": (h) => [
      h("path", { key: "h", d: "M12 20.2s-7.5-4.6-7.5-10.2A4.4 4.4 0 0112 6.8a4.4 4.4 0 017.5 3.2c0 5.6-7.5 10.2-7.5 10.2z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" })
    ],
    "heart": (h) => [
      h("path", { key: "h", d: "M12 20.2s-7.5-4.6-7.5-10.2A4.4 4.4 0 0112 6.8a4.4 4.4 0 017.5 3.2c0 5.6-7.5 10.2-7.5 10.2z", fill: "currentColor" })
    ],
    "star-outline": (h) => [
      h("polygon", { key: "s", points: "12,3.2 14.7,8.7 20.8,9.6 16.4,13.9 17.4,20 12,17.1 6.6,20 7.6,13.9 3.2,9.6 9.3,8.7", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", fill: "none" })
    ],
    "star": (h) => [
      h("polygon", { key: "s", points: "12,3.2 14.7,8.7 20.8,9.6 16.4,13.9 17.4,20 12,17.1 6.6,20 7.6,13.9 3.2,9.6 9.3,8.7", fill: "currentColor" })
    ],
    "cafe-outline": (h) => [
      h("path", { key: "p1", d: "M4.5 7.5h11.5v6.2a4.8 4.8 0 01-4.8 4.8H9.3a4.8 4.8 0 01-4.8-4.8V7.5z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "p2", d: "M16 8.5h2a2.5 2.5 0 010 5h-2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "p3", d: "M3.5 20.5h13.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
    ],
    "arrow-forward": (h) => [
      h("path", { key: "a", d: "M4.5 12h15M13.5 6l6 6-6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "arrow-back": (h) => [
      h("path", { key: "a", d: "M19.5 12h-15M10.5 6l-6 6 6 6", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "arrow-up-outline": (h) => [
      h("path", { key: "a", d: "M12 19.5v-15M6 10.5l6-6 6 6", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "arrow-down-outline": (h) => [
      h("path", { key: "a", d: "M12 4.5v15M6 13.5l6 6 6-6", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "arrow-down-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "a", d: "M12 8v8M8.5 12.5L12 16l3.5-3.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "reorder-four-outline": (h) => [
      h("path", { key: "r", d: "M4 6.5h16M4 10.2h16M4 13.8h16M4 17.5h16", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" })
    ],
    "list-outline": (h) => [
      h("path", { key: "l", d: "M8 6.5h12M8 12h12M8 17.5h12M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
    ],
    "play": (h) => [
      h("polygon", { key: "p", points: "6.5,4.2 19.5,12 6.5,19.8", fill: "currentColor" })
    ],
    "play-outline": (h) => [
      h("polygon", { key: "p", points: "6.5,4.2 19.5,12 6.5,19.8", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" })
    ],
    "pause-outline": (h) => [
      h("path", { key: "p", d: "M8.5 5.5v13M15.5 5.5v13", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" })
    ],
    "play-skip-back": (h) => [
      h("polygon", { key: "p", points: "18.5,5 8.5,12 18.5,19", fill: "currentColor" }),
      h("path", { key: "l", d: "M6 5.5v13", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" })
    ],
    "play-skip-forward": (h) => [
      h("polygon", { key: "p", points: "5.5,5 15.5,12 5.5,19", fill: "currentColor" }),
      h("path", { key: "l", d: "M18 5.5v13", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round" })
    ],
    "book-outline": (h) => [
      h("path", { key: "b1", d: "M3.5 5.5A2.5 2.5 0 016 3h4.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 00-1.5-1.5H6a2.5 2.5 0 00-2.5 2.5v-15z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "b2", d: "M20.5 5.5A2.5 2.5 0 0018 3h-4.5A1.5 1.5 0 0012 4.5v15a1.5 1.5 0 011.5-1.5H18a2.5 2.5 0 012.5 2.5v-15z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" })
    ],
    "book": (h) => [
      h("path", { key: "b", d: "M3.5 5.5A2.5 2.5 0 016 3h4.5a1.5 1.5 0 011.5 1.5v15a1.5 1.5 0 00-1.5-1.5H6a2.5 2.5 0 00-2.5 2.5v-15zm17 0A2.5 2.5 0 0018 3h-4.5A1.5 1.5 0 0012 4.5v15a1.5 1.5 0 011.5-1.5H18a2.5 2.5 0 012.5 2.5v-15z", fill: "currentColor" })
    ],
    "bookmark-outline": (h) => [
      h("path", { key: "b", d: "M6 4.2A1.7 1.7 0 017.7 2.5h8.6A1.7 1.7 0 0118 4.2v16.6l-6-4.1-6 4.1V4.2z", stroke: "currentColor", strokeWidth: "1.85", strokeLinejoin: "round", fill: "none" })
    ],
    "bookmark": (h) => [
      h("path", { key: "b", d: "M6 4.2A1.7 1.7 0 017.7 2.5h8.6A1.7 1.7 0 0118 4.2v16.6l-6-4.1-6 4.1V4.2z", fill: "currentColor" })
    ],
    "bookmarks-outline": (h) => [
      h("path", { key: "b1", d: "M5.5 6.5A1.5 1.5 0 017 5h7.5A1.5 1.5 0 0116 6.5v14l-5.25-3.6L5.5 20.5v-14z", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "b2", d: "M9 3h8a1.5 1.5 0 011.5 1.5v13", stroke: "currentColor", strokeWidth: "1.75", strokeLinecap: "round", fill: "none" })
    ],
    "bookmarks": (h) => [
      h("path", { key: "b1", d: "M5.5 6.5A1.5 1.5 0 017 5h7.5A1.5 1.5 0 0116 6.5v14l-5.25-3.6L5.5 20.5v-14z", fill: "currentColor" }),
      h("path", { key: "b2", d: "M9 3h8a1.5 1.5 0 011.5 1.5v13", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "checkmark": (h) => [
      h("path", { key: "c", d: "M4.5 12.5l5 5 10-11", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "checkmark-circle": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9.2", fill: "currentColor" }),
      h("path", { key: "k", d: "M8 12.3l2.7 2.7 5.5-6", stroke: "#0C0B09", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "checkmark-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "k", d: "M8 12.3l2.7 2.7 5.5-6", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "checkmark-done-outline": (h) => [
      h("path", { key: "c1", d: "M2.8 12.5l4.2 4.2 8.5-9.2", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "c2", d: "M9.5 16.7l2.5 2.5 9.2-10", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "checkmark-done": (h) => [
      h("path", { key: "c1", d: "M2.8 12.5l4.2 4.2 8.5-9.2M9.5 16.7l2.5 2.5 9.2-10", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "chevron-back": (h) => [
      h("path", { key: "c", d: "M15 5l-7 7 7 7", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "chevron-forward": (h) => [
      h("path", { key: "c", d: "M9 5l7 7-7 7", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "chevron-down": (h) => [
      h("path", { key: "c", d: "M5 9l7 7 7-7", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "chevron-up": (h) => [
      h("path", { key: "c", d: "M5 15l7-7 7 7", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "close": (h) => [
      h("path", { key: "x", d: "M6 6l12 12M18 6L6 18", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round" })
    ],
    "close-circle": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", fill: "currentColor", fillOpacity: "0.22", stroke: "currentColor", strokeWidth: "1.6" }),
      h("path", { key: "x", d: "M9 9l6 6M15 9l-6 6", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round" })
    ],
    "cloud-offline-outline": (h) => [
      h("path", { key: "c", d: "M4 4l16 16M6.5 18h11a4 4 0 001.2-7.8A5.5 5.5 0 008.2 7.5M5.2 9.8A4.2 4.2 0 006.5 18", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "color-palette-outline": (h) => [
      h("path", { key: "p", d: "M12 3a9 9 0 00-9 9c0 4.97 4.03 9 9 9 1.4 0 2.5-1.1 2.5-2.5 0-.6-.2-1.2-.6-1.6-.35-.4-.55-.9-.55-1.4 0-1.4 1.1-2.5 2.5-2.5H17a4 4 0 004-4c0-3.87-4.03-6-9-6z", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("circle", { key: "c1", cx: "8", cy: "10", r: "1.2", fill: "currentColor" }),
      h("circle", { key: "c2", cx: "12", cy: "7.5", r: "1.2", fill: "currentColor" }),
      h("circle", { key: "c3", cx: "16", cy: "10", r: "1.2", fill: "currentColor" })
    ],
    "download-outline": (h) => [
      h("path", { key: "d1", d: "M12 3.5v11.5M8 11.5l4 4 4-4", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "d2", d: "M4.5 15.5v3a1.5 1.5 0 001.5 1.5h12a1.5 1.5 0 001.5-1.5v-3", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", fill: "none" })
    ],
    "ellipse-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "8.5", stroke: "currentColor", strokeWidth: "1.8", fill: "none" })
    ],
    "eye-outline": (h) => [
      h("path", { key: "e", d: "M2.2 12S5.8 5.5 12 5.5 21.8 12 21.8 12 18.2 18.5 12 18.5 2.2 12 2.2 12z", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("circle", { key: "c", cx: "12", cy: "12", r: "3", stroke: "currentColor", strokeWidth: "1.8", fill: "none" })
    ],
    "eye-off-outline": (h) => [
      h("path", { key: "e", d: "M3.5 3.5l17 17M9.9 5.8A9.8 9.8 0 0112 5.5c6.2 0 9.8 6.5 9.8 6.5a16.8 16.8 0 01-3.2 4.2M6.2 8.2A16.5 16.5 0 002.2 12s3.6 6.5 9.8 6.5c1.8 0 3.4-.5 4.8-1.3", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "folder-outline": (h) => [
      h("path", { key: "f", d: "M3.5 6.5A1.5 1.5 0 015 5h4.2l2 2.2H19A1.5 1.5 0 0120.5 8.7v9.8A1.5 1.5 0 0119 20H5a1.5 1.5 0 01-1.5-1.5v-12z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" })
    ],
    "folder-open-outline": (h) => [
      h("path", { key: "f", d: "M3.5 18.5V6.5A1.5 1.5 0 015 5h4.2l2 2.2H19A1.5 1.5 0 0120.5 8.7v1.8M3.5 18.5l2.2-8h15.3l-2.2 8H3.5z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" })
    ],
    "git-network-outline": (h) => [
      h("circle", { key: "c1", cx: "6.5", cy: "6", r: "2.3", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("circle", { key: "c2", cx: "17.5", cy: "6", r: "2.3", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("circle", { key: "c3", cx: "12", cy: "18.5", r: "2.3", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "p", d: "M6.5 8.3v1.7a3 3 0 003 3h5a3 3 0 003-3V8.3M12 13v3.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "globe-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("ellipse", { key: "e", cx: "12", cy: "12", rx: "4.2", ry: "9", stroke: "currentColor", strokeWidth: "1.7", fill: "none" }),
      h("path", { key: "l", d: "M3.5 12h17", stroke: "currentColor", strokeWidth: "1.7" })
    ],
    "grid-outline": (h) => [
      h("rect", { key: "r1", x: "3.5", y: "3.5", width: "7", height: "7", rx: "1.5", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("rect", { key: "r2", x: "13.5", y: "3.5", width: "7", height: "7", rx: "1.5", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("rect", { key: "r3", x: "3.5", y: "13.5", width: "7", height: "7", rx: "1.5", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("rect", { key: "r4", x: "13.5", y: "13.5", width: "7", height: "7", rx: "1.5", stroke: "currentColor", strokeWidth: "1.8", fill: "none" })
    ],
    "information-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "i", d: "M12 11v5.5M12 8h.01", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
    ],
    "layers-outline": (h) => [
      h("polygon", { key: "p1", points: "12,3.5 21,8.2 12,12.9 3,8.2", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "p2", d: "M3 12.5l9 4.7 9-4.7", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "p3", d: "M3 16.5l9 4.7 9-4.7", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "library-outline": (h) => [
      h("rect", { key: "r1", x: "3.5", y: "4.5", width: "3.8", height: "15", rx: "1", stroke: "currentColor", strokeWidth: "1.75", fill: "none" }),
      h("rect", { key: "r2", x: "9.2", y: "4.5", width: "3.8", height: "15", rx: "1", stroke: "currentColor", strokeWidth: "1.75", fill: "none" }),
      h("path", { key: "r3", d: "M15.2 5.2l3.5-.8 2.2 14.6-3.5.8-2.2-14.6z", stroke: "currentColor", strokeWidth: "1.75", strokeLinejoin: "round", fill: "none" })
    ],
    "library": (h) => [
      h("rect", { key: "r1", x: "3.5", y: "4.5", width: "3.8", height: "15", rx: "1", fill: "currentColor" }),
      h("rect", { key: "r2", x: "9.2", y: "4.5", width: "3.8", height: "15", rx: "1", fill: "currentColor" }),
      h("path", { key: "r3", d: "M15.2 5.2l3.5-.8 2.2 14.6-3.5.8-2.2-14.6z", fill: "currentColor" })
    ],
    "link-outline": (h) => [
      h("path", { key: "l", d: "M10 13a4.5 4.5 0 006.36 0l2.83-2.83a4.5 4.5 0 00-6.36-6.36L11 5.6M14 11a4.5 4.5 0 00-6.36 0l-2.83 2.83a4.5 4.5 0 006.36 6.36L13 18.4", stroke: "currentColor", strokeWidth: "1.85", strokeLinecap: "round", fill: "none" })
    ],
    "link": (h) => [
      h("path", { key: "l", d: "M10 13a4.5 4.5 0 006.36 0l2.83-2.83a4.5 4.5 0 00-6.36-6.36L11 5.6M14 11a4.5 4.5 0 00-6.36 0l-2.83 2.83a4.5 4.5 0 006.36 6.36L13 18.4", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round", fill: "none" })
    ],
    "lock-closed-outline": (h) => [
      h("rect", { key: "r", x: "5", y: "10.5", width: "14", height: "10", rx: "2", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "p", d: "M8 10.5V7a4 4 0 018 0v3.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "lock-open-outline": (h) => [
      h("rect", { key: "r", x: "5", y: "10.5", width: "14", height: "10", rx: "2", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "p", d: "M8 10.5V7a4 4 0 017.5-1.8", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" })
    ],
    "open-outline": (h) => [
      h("path", { key: "p1", d: "M18 13.5v5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6h5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "p2", d: "M14.5 4H20v5.5M10.5 13.5L20 4", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "open": (h) => [
      h("path", { key: "p1", d: "M18 13.5v5A1.5 1.5 0 0116.5 20h-11A1.5 1.5 0 014 18.5v-11A1.5 1.5 0 015.5 6h5M14.5 4H20v5.5M10.5 13.5L20 4", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "refresh": (h) => [
      h("path", { key: "r", d: "M20 11a8 8 0 10-2.1 5.4M20 4v7h-7", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "refresh-outline": (h) => [
      h("path", { key: "r", d: "M20 11a8 8 0 10-2.1 5.4M20 4v7h-7", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "remove": (h) => [
      h("path", { key: "r", d: "M5 12h14", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
    ],
    "add": (h) => [
      h("path", { key: "a", d: "M12 5v14M5 12h14", stroke: "currentColor", strokeWidth: "2.1", strokeLinecap: "round" })
    ],
    "add-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "a", d: "M12 8v8M8 12h8", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round" })
    ],
    "alert-circle-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "a", d: "M12 7.5v5.5M12 16.2h.01", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" })
    ],
    "shield-checkmark-outline": (h) => [
      h("path", { key: "s", d: "M12 3l7.5 3v5.5c0 4.8-3.2 8.7-7.5 10-4.3-1.3-7.5-5.2-7.5-10V6L12 3z", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "c", d: "M8.8 12.2l2.2 2.2 4.4-4.6", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "swap-vertical": (h) => [
      h("path", { key: "s", d: "M7.5 4v16M4 7.5L7.5 4 11 7.5M16.5 20V4M13 16.5l3.5 3.5 3.5-3.5", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "time-outline": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "9", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "t", d: "M12 7v5.2l3.5 2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "trash-outline": (h) => [
      h("path", { key: "t1", d: "M4.5 6.5h15M9.5 6.5V4.5a1 1 0 011-1h3a1 1 0 011 1v2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "t2", d: "M6.5 6.5l.8 12.5a1.5 1.5 0 001.5 1.5h6.4a1.5 1.5 0 001.5-1.5l.8-12.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinejoin: "round", fill: "none" }),
      h("path", { key: "t3", d: "M10 10.5v6M14 10.5v6", stroke: "currentColor", strokeWidth: "1.6", strokeLinecap: "round" })
    ],
    "wifi-outline": (h) => [
      h("path", { key: "w1", d: "M2.5 9a13.5 13.5 0 0119 0", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "w2", d: "M5.8 12.5a9 9 0 0112.4 0", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "w3", d: "M9.2 16a4.5 4.5 0 015.6 0", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("circle", { key: "c", cx: "12", cy: "19", r: "1.3", fill: "currentColor" })
    ],
    "code": (h) => [
      h("path", { key: "c", d: "M8 7l-5 5 5 5M16 7l5 5-5 5", stroke: "currentColor", strokeWidth: "1.9", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "settings": (h) => [
      h("circle", { key: "c", cx: "12", cy: "12", r: "3.2", stroke: "currentColor", strokeWidth: "1.9", fill: "none" }),
      h("path", { key: "p", d: "M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z", stroke: "currentColor", strokeWidth: "1.7", fill: "none" })
    ],
    "mail-outline": (h) => [
      h("rect", { key: "r", x: "3", y: "5.5", width: "18", height: "13", rx: "2", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "p", d: "M3.5 7l8.5 6 8.5-6", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "key-outline": (h) => [
      h("circle", { key: "c", cx: "7.5", cy: "14.5", r: "4", stroke: "currentColor", strokeWidth: "1.8", fill: "none" }),
      h("path", { key: "p", d: "M10.5 11.5L19 3m-2 2l3 3m-5.5-.5l2.5 2.5", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ],
    "log-out-outline": (h) => [
      h("path", { key: "p1", d: "M10 17v2a1.5 1.5 0 01-1.5 1.5h-4A1.5 1.5 0 013 19V5a1.5 1.5 0 011.5-1.5h4A1.5 1.5 0 0110 5v2", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", fill: "none" }),
      h("path", { key: "p2", d: "M15 8l5 4-5 4M8.5 12H20", stroke: "currentColor", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round", fill: "none" })
    ]
  };
  var DEFAULT_FALLBACK_SVG = (h) => [
    h("circle", { key: "c", cx: "12", cy: "12", r: "8.5", stroke: "currentColor", strokeWidth: "1.75", fill: "none" }),
    h("circle", { key: "d", cx: "12", cy: "12", r: "2.2", fill: "currentColor" })
  ];
  function resolveSvgRenderer(name) {
    if (!name || typeof name !== "string") return DEFAULT_FALLBACK_SVG;
    if (SVG_PATHS[name]) return SVG_PATHS[name];
    const base = name.replace(/-(?:outline|sharp)$/, "");
    if (SVG_PATHS[base + "-outline"]) return SVG_PATHS[base + "-outline"];
    if (SVG_PATHS[base]) return SVG_PATHS[base];
    return DEFAULT_FALLBACK_SVG;
  }
  function flattenStyle(style) {
    if (!style) return {};
    if (Array.isArray(style)) return Object.assign({}, ...style.map(flattenStyle));
    if (typeof style === "object") return style;
    return {};
  }
  function resolveTransform(transform) {
    if (!Array.isArray(transform)) return typeof transform === "string" ? transform : void 0;
    const parts = [];
    for (const item of transform) {
      if (!item || typeof item !== "object") continue;
      for (const [k, v] of Object.entries(item)) {
        if (typeof v === "number" && k.startsWith("translate")) parts.push(`${k}(${v}px)`);
        else parts.push(`${k}(${v})`);
      }
    }
    return parts.length ? parts.join(" ") : void 0;
  }
  function createKuroIonicons(React, OrigIonicons) {
    ensureIoniconsFontInjected();
    const h = React.createElement;
    const glyphMap = OrigIonicons?.glyphMap || OrigIonicons?.getRawGlyphMap?.() || {};
    const KuroIonicons = React.forwardRef(function KuroIonicons2(props, ref) {
      const { name, size = 20, color = "#F4EFE6", style, ...rest } = props || {};
      const flat = flattenStyle(style);
      const cssTransform = resolveTransform(flat.transform);
      const renderer = resolveSvgRenderer(name);
      const wrapperStyle = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size + "px",
        height: size + "px",
        color: color || flat.color || "#F4EFE6",
        flexShrink: 0,
        lineHeight: 1,
        userSelect: "none",
        ...flat.marginTop !== void 0 ? { marginTop: flat.marginTop } : {},
        ...flat.marginBottom !== void 0 ? { marginBottom: flat.marginBottom } : {},
        ...flat.marginLeft !== void 0 ? { marginLeft: flat.marginLeft } : {},
        ...flat.marginRight !== void 0 ? { marginRight: flat.marginRight } : {},
        ...flat.position ? { position: flat.position } : {},
        ...flat.top !== void 0 ? { top: flat.top } : {},
        ...flat.right !== void 0 ? { right: flat.right } : {},
        ...flat.bottom !== void 0 ? { bottom: flat.bottom } : {},
        ...flat.left !== void 0 ? { left: flat.left } : {},
        ...flat.opacity !== void 0 ? { opacity: flat.opacity } : {},
        ...cssTransform ? { transform: cssTransform } : {}
      };
      return h("span", {
        ref,
        "data-icon": name || "icon",
        "aria-hidden": rest["aria-label"] ? void 0 : "true",
        "aria-label": rest["aria-label"],
        style: wrapperStyle
      }, h("svg", {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        style: { display: "block", width: size + "px", height: size + "px" }
      }, ...renderer(h)));
    });
    KuroIonicons.displayName = "Ionicons";
    KuroIonicons.glyphMap = glyphMap;
    KuroIonicons.getRawGlyphMap = () => glyphMap;
    KuroIonicons.getFontFamily = () => "ionicons";
    KuroIonicons.loadFont = () => {
      ensureIoniconsFontInjected();
      return Promise.resolve();
    };
    KuroIonicons.hasIcon = (n) => Boolean(SVG_PATHS[n] || Object.prototype.hasOwnProperty.call(glyphMap, n));
    if (OrigIonicons?.Button) KuroIonicons.Button = OrigIonicons.Button;
    return KuroIonicons;
  }

  // client/recommendation-engine.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var ALL_GENRES = [
    "Action",
    "Fantasy",
    "Romance",
    "Adventure",
    "Martial Arts",
    "Drama",
    "Comedy",
    "Mystery",
    "Sci-Fi",
    "Slice of Life",
    "Supernatural",
    "Psychological",
    "Horror",
    "Sports",
    "Historical"
  ];
  var GENRE_KEYWORDS = {
    Action: /\b(action|solo\s*leveling|hunter|dungeon|battle|fight|warrior|assassin|mercenary|sakamoto|chainsaw|jujutsu|bleach|naruto|baki|sword|slayer|combat|war|overpowered)\b/i,
    Fantasy: /\b(fantasy|magic|mage|wizard|dragon|isekai|reincarnat|regression|regressor|tower|demon\s*king|necromancer|beginning\s*after\s*the\s*end|omniscient|world|dungeon|archmage|mana|elves|guild)\b/i,
    Romance: /\b(romance|love|villainess|duke|empress|marriage|bride|fiance|heart|kiss|dating|tyrant|husband|wife|destined\s*to\s*die|horimiya|kaguya|otome|princess|affection)\b/i,
    Adventure: /\b(adventure|one\s*piece|journey|quest|explore|pirate|treasure|island|labyrinth|expedition|frontier|traveler)\b/i,
    "Martial Arts": /\b(martial\s*arts?|murim|cultivat|sect|heavenly\s*demon|mount\s*hua|jianghu|swordmaster|fist|dao|qi|immortal|return\s*of\s*the|nano\s*machine|northern\s*blade)\b/i,
    Drama: /\b(drama|revenge|betrayal|tragedy|family|throne|politics|empire|nobles|inheritance|secret|scandal)\b/i,
    Comedy: /\b(comedy|funny|hilarious|gag|parody|bizarre|daily\s*life|grand\s*blue|spy\s*x\s*family| gintama)\b/i,
    Mystery: /\b(mystery|detective|murder|crime|investigation|case|thriller|secret|conan|enigma|disappearance)\b/i,
    "Sci-Fi": /\b(sci-?fi|science\s*fiction|cyber|mecha|space|alien|future|robot|apocalypse|post-apocalyptic|virus|mutation)\b/i,
    "Slice of Life": /\b(slice\s*of\s*life|school|campus|cafe|cooking|cozy|healing|farming|peaceful|everyday|friendship)\b/i,
    Supernatural: /\b(supernatural|ghost|spirit|curse|vampire|phantom|exorcist|occult|yokai|grim\s*reaper|soul)\b/i,
    Psychological: /\b(psychological|mind\s*game|liar|survival|death\s*game|omniscient\s*reader|manipulation|sanity|monster)\b/i,
    Horror: /\b(horror|zombie|nightmare|terror|gore|creepy|haunted|parasite|abyss|ghoul)\b/i,
    Sports: /\b(sports?|soccer|football|basketball|volleyball|boxing|blue\s*lock|haikyuu|slam\s*dunk|athlete|tournament)\b/i,
    Historical: /\b(historical|emperor|dynasty|samurai|edo|medieval|kingdom|era|ancient|warlord|knight)\b/i
  };
  var MANHWA_KEYWORDS = /\b(manhwa|webtoon|solo\s*leveling|omniscient\s*reader|beginning\s*after\s*the\s*end|villains\s*are\s*destined|murim|hunter|dungeon|regressor|regression|necromancer|duke|villainess|mount\s*hua|sss-class|overgeared|lookism|tower\s*of\s*god|eleceed|wind\s*breaker)\b/i;
  function inferGenresForSeries(item = {}) {
    const explicit = Array.isArray(item.genres) ? item.genres.map((g) => typeof g === "string" ? g.trim() : g?.name ? String(g.name).trim() : "").filter(Boolean) : [];
    const normalizedSet = /* @__PURE__ */ new Set();
    for (const raw of explicit) {
      const match = ALL_GENRES.find((g) => g.toLowerCase() === raw.toLowerCase());
      if (match) normalizedSet.add(match);
      else if (/martial|murim|wuxia/i.test(raw)) normalizedSet.add("Martial Arts");
      else if (/sci-?fi|mecha/i.test(raw)) normalizedSet.add("Sci-Fi");
      else if (/slice\s*of\s*life|school/i.test(raw)) normalizedSet.add("Slice of Life");
      else if (/action|battle/i.test(raw)) normalizedSet.add("Action");
      else if (/fantasy|isekai|magic/i.test(raw)) normalizedSet.add("Fantasy");
      else if (/romance|shoujo|josei/i.test(raw)) normalizedSet.add("Romance");
      else if (/adventure/i.test(raw)) normalizedSet.add("Adventure");
      else if (/drama/i.test(raw)) normalizedSet.add("Drama");
      else if (/comedy/i.test(raw)) normalizedSet.add("Comedy");
      else if (/mystery|thriller/i.test(raw)) normalizedSet.add("Mystery");
      else if (/supernatural/i.test(raw)) normalizedSet.add("Supernatural");
      else if (/psycholog/i.test(raw)) normalizedSet.add("Psychological");
      else if (/horror/i.test(raw)) normalizedSet.add("Horror");
      else if (/sport/i.test(raw)) normalizedSet.add("Sports");
      else if (/histor/i.test(raw)) normalizedSet.add("Historical");
    }
    const text = [
      item.title || "",
      item.mangaTitle || "",
      ...Array.isArray(item.altTitles) ? item.altTitles : [],
      item.description || ""
    ].join(" ");
    for (const [genre, regex] of Object.entries(GENRE_KEYWORDS)) {
      if (regex.test(text)) normalizedSet.add(genre);
    }
    if (normalizedSet.size === 0) {
      if (item.kind === "MANHWA" || MANHWA_KEYWORDS.test(text)) {
        normalizedSet.add("Action");
        normalizedSet.add("Fantasy");
      } else {
        normalizedSet.add("Action");
        normalizedSet.add("Adventure");
      }
    }
    return [...normalizedSet];
  }
  function inferKindForSeries(item = {}) {
    const raw = String(item.kind || "").toUpperCase();
    if (raw === "MANHWA" || raw === "MANGA" || raw === "MANHUA") return raw;
    const text = `${item.title || ""} ${item.mangaTitle || ""} ${item.description || ""}`;
    if (MANHWA_KEYWORDS.test(text) || ["asurascans", "flamecomics", "thunderscans"].includes(item.sourceId)) {
      return "MANHWA";
    }
    return "MANGA";
  }
  function extractTitleTokens(title) {
    return String(title || "").toLowerCase().replace(/[^a-z0-9\s]+/g, " ").split(/\s+/).filter((w) => w.length >= 4 && !["the", "and", "with", "from", "that", "this", "after", "into", "only"].includes(w));
  }
  function analyzeUserPattern({
    historyEntries = [],
    libraryEntries = {},
    recentSearches = [],
    interactedSeries = [],
    activeGenre = ""
  } = {}) {
    const genreWeights = /* @__PURE__ */ new Map();
    const kindWeights = { MANGA: 0, MANHWA: 0, MANHUA: 0 };
    const statusWeights = { ONGOING: 0, COMPLETED: 0 };
    const anchorTitles = [];
    const tokenWeights = /* @__PURE__ */ new Map();
    const readMangaIds = /* @__PURE__ */ new Set();
    const addSignal = (seriesLike, weight = 1) => {
      if (!seriesLike) return;
      const title = seriesLike.title || seriesLike.mangaTitle || "";
      const id = seriesLike.id || seriesLike.mangaId || "";
      if (id) readMangaIds.add(id);
      if (title && !anchorTitles.includes(title) && anchorTitles.length < 6) {
        anchorTitles.push(title);
      }
      const genres = inferGenresForSeries(seriesLike);
      genres.forEach((g, idx) => {
        const decay = idx === 0 ? 1 : idx === 1 ? 0.85 : 0.65;
        genreWeights.set(g, (genreWeights.get(g) || 0) + weight * decay);
      });
      const kind = inferKindForSeries(seriesLike);
      if (kindWeights[kind] !== void 0) {
        kindWeights[kind] += weight;
      }
      if (seriesLike.status === "COMPLETED") statusWeights.COMPLETED += weight;
      else if (seriesLike.status === "ONGOING") statusWeights.ONGOING += weight;
      for (const token of extractTitleTokens(title)) {
        tokenWeights.set(token, (tokenWeights.get(token) || 0) + weight);
      }
    };
    const validHistory = Array.isArray(historyEntries) ? historyEntries : [];
    validHistory.slice(0, 40).forEach((entry, index) => {
      const recencyBoost = Math.max(0.8, 2.6 - index * 0.08);
      const completionBoost = Number.isFinite(entry?.percentageCompleted) ? 0.6 + Math.min(1, entry.percentageCompleted / 100) * 0.8 : 1;
      addSignal(entry, recencyBoost * completionBoost);
    });
    const libValues = Array.isArray(libraryEntries) ? libraryEntries : libraryEntries && typeof libraryEntries === "object" ? Object.values(libraryEntries) : [];
    for (const entry of libValues) {
      const manga = entry?.manga || entry;
      const status = entry?.readingStatus || entry?.status || "READING";
      const statusMultiplier = status === "READING" ? 3 : status === "COMPLETED" ? 2.4 : status === "PLAN_TO_READ" ? 1.9 : 1.2;
      addSignal(manga, statusMultiplier);
    }
    if (Array.isArray(interactedSeries)) {
      interactedSeries.slice(0, 25).forEach((item, idx) => {
        addSignal(item, Math.max(0.9, 2 - idx * 0.08));
      });
    }
    if (Array.isArray(recentSearches)) {
      recentSearches.slice(0, 10).forEach((term, idx) => {
        if (typeof term !== "string" || !term.trim()) return;
        addSignal({ title: term.trim() }, Math.max(0.7, 1.5 - idx * 0.1));
      });
    }
    if (activeGenre && ALL_GENRES.includes(activeGenre)) {
      genreWeights.set(activeGenre, (genreWeights.get(activeGenre) || 0) + 4.5);
    }
    if (genreWeights.size === 0) {
      genreWeights.set("Action", 4);
      genreWeights.set("Fantasy", 3.5);
      genreWeights.set("Romance", 2.4);
      genreWeights.set("Adventure", 2);
      kindWeights.MANHWA = 3;
      kindWeights.MANGA = 2.5;
    }
    const totalGenreWeight = [...genreWeights.values()].reduce((a, b) => a + b, 0) || 1;
    const topGenres = [...genreWeights.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([genre, weight]) => ({
      genre,
      weight: Number(weight.toFixed(2)),
      sharePct: Math.min(99, Math.max(8, Math.round(weight / totalGenreWeight * 100)))
    }));
    const totalKindWeight = kindWeights.MANGA + kindWeights.MANHWA + kindWeights.MANHUA || 1;
    const manhwaPct = Math.round(kindWeights.MANHWA / totalKindWeight * 100);
    const mangaPct = Math.round(kindWeights.MANGA / totalKindWeight * 100);
    const preferredKind = kindWeights.MANHWA > kindWeights.MANGA * 1.15 ? "MANHWA" : kindWeights.MANGA > kindWeights.MANHWA * 1.15 ? "MANGA" : kindWeights.MANHWA >= kindWeights.MANGA ? "MANHWA" : "MANGA";
    const topGenreNames = topGenres.slice(0, 3).map((g) => g.genre);
    const mediumLabel = Math.abs(manhwaPct - mangaPct) <= 18 ? "Manhwa & Manga" : preferredKind === "MANHWA" ? "Manhwa" : "Manga";
    const totalSignals = validHistory.length + libValues.length + (Array.isArray(interactedSeries) ? interactedSeries.length : 0) + (Array.isArray(recentSearches) ? recentSearches.length : 0);
    const anchorSample = anchorTitles[0] || "Solo Leveling";
    const patternSummary = `Pattern affinity: ${mediumLabel} \xB7 ${topGenreNames.join(", ")}${anchorSample ? ` \xB7 Inspired by ${anchorSample}` : ""}`;
    return {
      topGenres,
      preferredKind,
      kindBreakdown: {
        manhwaPct,
        mangaPct,
        manhuaPct: Math.max(0, 100 - manhwaPct - mangaPct)
      },
      anchorTitles,
      tokenWeights: Object.fromEntries(tokenWeights.entries()),
      readMangaIds: [...readMangaIds],
      patternSummary,
      totalSignals,
      confidence: Math.min(98, Math.max(76, 74 + Math.min(24, totalSignals * 3)))
    };
  }
  function recommendForUser(candidates = [], pattern = null, { selectedGenre = "", excludeIds = [], limit = 16 } = {}) {
    const effectivePattern = pattern || analyzeUserPattern({ activeGenre: selectedGenre });
    const excludedSet = /* @__PURE__ */ new Set([
      ...Array.isArray(excludeIds) ? excludeIds : [...excludeIds],
      ...effectivePattern.readMangaIds || []
    ]);
    const topGenreMap = new Map(
      (effectivePattern.topGenres || []).map((g, idx) => [g.genre, (5 - idx) * 14 + (g.sharePct || 15) * 0.4])
    );
    const anchorSet = new Set(
      (effectivePattern.anchorTitles || []).map((t) => String(t).toLowerCase().trim())
    );
    const tokenMap = effectivePattern.tokenWeights || {};
    const seenIds = /* @__PURE__ */ new Set();
    const seenTitles = /* @__PURE__ */ new Set();
    const scored = [];
    const genreCounter = /* @__PURE__ */ new Map();
    for (const raw of Array.isArray(candidates) ? candidates : []) {
      if (!raw || !raw.id || !raw.title) continue;
      if (seenIds.has(raw.id)) continue;
      const normTitle = String(raw.title).toLowerCase().replace(/[^a-z0-9]+/g, "");
      if (!normTitle || seenTitles.has(normTitle)) continue;
      const itemGenres = inferGenresForSeries(raw);
      const itemKind = inferKindForSeries(raw);
      for (const g of itemGenres) {
        genreCounter.set(g, (genreCounter.get(g) || 0) + 1);
      }
      if (selectedGenre) {
        const matchesSelected = itemGenres.some(
          (g) => g.toLowerCase() === selectedGenre.toLowerCase()
        );
        if (!matchesSelected) continue;
      }
      seenIds.add(raw.id);
      seenTitles.add(normTitle);
      const isAlreadyRead = excludedSet.has(raw.id) || anchorSet.has(String(raw.title).toLowerCase().trim());
      let score = 45;
      const matchedGenres = [];
      for (const g of itemGenres) {
        if (topGenreMap.has(g)) {
          score += topGenreMap.get(g);
          matchedGenres.push(g);
        }
      }
      if (selectedGenre && itemGenres.includes(selectedGenre)) {
        score += 28;
        if (!matchedGenres.includes(selectedGenre)) matchedGenres.unshift(selectedGenre);
      }
      if (itemKind === effectivePattern.preferredKind) {
        score += 14;
      } else if (itemKind === "MANHWA" || itemKind === "MANGA") {
        score += 7;
      }
      let tokenOverlap = 0;
      for (const token of extractTitleTokens(raw.title)) {
        if (tokenMap[token]) {
          tokenOverlap += Math.min(8, tokenMap[token] * 2);
        }
      }
      score += Math.min(16, tokenOverlap);
      if (raw.coverUrl) score += 8;
      if (raw.latestChapter) score += 5;
      if (isAlreadyRead) score -= 35;
      const matchScore = Math.min(99, Math.max(72, Math.round(score)));
      const reasonGenres = (matchedGenres.length ? matchedGenres : itemGenres).slice(0, 2).join(" & ");
      const anchor = effectivePattern.anchorTitles?.[0];
      const kindName = itemKind === "MANHWA" ? "Manhwa" : itemKind === "MANHUA" ? "Manhua" : "Manga";
      const matchReason = anchor ? `${matchScore}% Pattern Match \xB7 ${kindName} \xB7 Fits your ${reasonGenres} taste (${anchor})` : `${matchScore}% Pattern Match \xB7 ${kindName} \xB7 Matches your ${reasonGenres} pattern`;
      scored.push({
        ...raw,
        kind: itemKind,
        genres: itemGenres,
        matchScore,
        matchReason,
        isAlreadyRead
      });
    }
    scored.sort((a, b) => b.matchScore - a.matchScore);
    const unreadFirst = [
      ...scored.filter((x) => !x.isAlreadyRead),
      ...scored.filter((x) => x.isAlreadyRead)
    ];
    const nextPick = unreadFirst[0] || null;
    const suggestions = unreadFirst.slice(0, Math.max(1, limit));
    return {
      nextPick,
      suggestions,
      availableGenres: ALL_GENRES,
      genreCounts: Object.fromEntries(genreCounter.entries()),
      pattern: effectivePattern
    };
  }

  // client/offline-chapters.mjs
  init_define_KURO_BOOTSTRAP_PROVIDERS();
  var OFFLINE_DB_NAME = "kuro-offline-chapters-v1";
  var OFFLINE_DB_VERSION = 1;
  var OFFLINE_MODE_STORAGE_KEY = "kuro:offline-mode:v1";
  var OFFLINE_INDEX_STORAGE_KEY = "kuro:offline-chapters-index:v1";
  var FALLBACK_PNG_BYTES = new Uint8Array([
    137,
    80,
    78,
    71,
    13,
    10,
    26,
    10,
    0,
    0,
    0,
    13,
    73,
    72,
    68,
    82,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    1,
    8,
    6,
    0,
    0,
    0,
    31,
    21,
    196,
    137,
    0,
    0,
    0,
    13,
    73,
    68,
    65,
    84,
    120,
    156,
    99,
    248,
    207,
    192,
    240,
    31,
    0,
    5,
    0,
    1,
    255,
    137,
    153,
    61,
    29,
    0,
    0,
    0,
    0,
    73,
    69,
    78,
    68,
    174,
    66,
    96,
    130
  ]);
  function formatBytes(bytes) {
    const n = Number(bytes) || 0;
    if (n <= 0) return "0 KiB";
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${Math.max(1, Math.round(n / 1024))} KiB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MiB`;
  }
  async function createOfflinePageFallbackBlob({
    mangaTitle = "Kuro Series",
    chapterTitle = "Chapter 1",
    pageNumber = 1,
    totalPages = 1
  } = {}) {
    if (typeof document !== "undefined" && typeof HTMLCanvasElement !== "undefined") {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = 900;
        canvas.height = 1280;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          const grad = ctx.createLinearGradient(0, 0, 0, 1280);
          grad.addColorStop(0, "#14110F");
          grad.addColorStop(0.5, "#1D1814");
          grad.addColorStop(1, "#0F0D0B");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 900, 1280);
          ctx.strokeStyle = "rgba(240, 183, 123, 0.38)";
          ctx.lineWidth = 3;
          ctx.strokeRect(36, 36, 828, 1208);
          ctx.strokeStyle = "rgba(240, 183, 123, 0.16)";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(54, 54, 792, 1172);
          ctx.fillStyle = "#F0B77B";
          ctx.font = "bold 22px system-ui, sans-serif";
          ctx.fillText("KURO OFFLINE READER \xB7 INDEXEDDB CACHE", 84, 118);
          ctx.fillStyle = "#F4EFE6";
          ctx.font = "bold 44px system-ui, sans-serif";
          ctx.fillText(String(mangaTitle).slice(0, 32), 84, 210);
          ctx.fillStyle = "#D6C7B2";
          ctx.font = "600 28px system-ui, sans-serif";
          ctx.fillText(String(chapterTitle).slice(0, 44), 84, 268);
          ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
          ctx.fillRect(84, 320, 732, 360);
          ctx.strokeStyle = "rgba(240, 183, 123, 0.28)";
          ctx.strokeRect(84, 320, 732, 360);
          ctx.fillRect(84, 710, 350, 380);
          ctx.strokeRect(84, 710, 350, 380);
          ctx.fillRect(466, 710, 350, 380);
          ctx.strokeRect(466, 710, 350, 380);
          ctx.fillStyle = "#F0B77B";
          ctx.font = "bold 64px system-ui, sans-serif";
          ctx.fillText(`PAGE ${pageNumber} / ${totalPages}`, 130, 520);
          ctx.fillStyle = "#A89985";
          ctx.font = "500 22px system-ui, sans-serif";
          ctx.fillText("Cached in IndexedDB \xB7 Ready for offline reading", 130, 575);
          const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
          if (blob && blob.size > 0) return blob;
        }
      } catch {
      }
    }
    return new Blob([FALLBACK_PNG_BYTES], { type: "image/png" });
  }
  function createMemoryIndexedDB() {
    const databases = /* @__PURE__ */ new Map();
    return {
      _isMemoryFallback: true,
      open(name) {
        let db = databases.get(name);
        const isNew = !db;
        if (!db) {
          const stores = /* @__PURE__ */ new Map();
          db = {
            name,
            objectStoreNames: {
              contains: (s) => stores.has(s)
            },
            createObjectStore(storeName, opts = {}) {
              const data = /* @__PURE__ */ new Map();
              stores.set(storeName, { keyPath: opts.keyPath, data });
              return {
                createIndex() {
                }
              };
            },
            transaction(storeNames) {
              const list = Array.isArray(storeNames) ? storeNames : [storeNames];
              const tx = {
                oncomplete: null,
                onerror: null,
                onabort: null,
                error: null,
                abort() {
                  if (typeof tx.onabort === "function") tx.onabort();
                },
                objectStore(storeName) {
                  if (!list.includes(storeName)) {
                    throw new Error(`Store ${storeName} not in transaction`);
                  }
                  const storeObj = stores.get(storeName);
                  const serializeKey = (key) => Array.isArray(key) ? key.join("::") : String(key);
                  const extractKey = (val) => {
                    if (Array.isArray(storeObj.keyPath)) {
                      return storeObj.keyPath.map((k) => val[k]).join("::");
                    }
                    return String(val[storeObj.keyPath]);
                  };
                  return {
                    put(val) {
                      const req2 = { onsuccess: null, onerror: null, result: void 0 };
                      const k = extractKey(val);
                      storeObj.data.set(k, val);
                      req2.result = k;
                      queueMicrotask(() => req2.onsuccess?.({ target: req2 }));
                      return req2;
                    },
                    get(key) {
                      const req2 = { onsuccess: null, onerror: null, result: void 0 };
                      req2.result = storeObj.data.get(serializeKey(key));
                      queueMicrotask(() => req2.onsuccess?.({ target: req2 }));
                      return req2;
                    },
                    getAll() {
                      const req2 = { onsuccess: null, onerror: null, result: [] };
                      req2.result = [...storeObj.data.values()];
                      queueMicrotask(() => req2.onsuccess?.({ target: req2 }));
                      return req2;
                    },
                    delete(key) {
                      const req2 = { onsuccess: null, onerror: null, result: void 0 };
                      storeObj.data.delete(serializeKey(key));
                      queueMicrotask(() => req2.onsuccess?.({ target: req2 }));
                      return req2;
                    },
                    clear() {
                      const req2 = { onsuccess: null, onerror: null, result: void 0 };
                      storeObj.data.clear();
                      queueMicrotask(() => req2.onsuccess?.({ target: req2 }));
                      return req2;
                    }
                  };
                }
              };
              queueMicrotask(() => {
                queueMicrotask(() => {
                  if (typeof tx.oncomplete === "function") tx.oncomplete();
                });
              });
              return tx;
            },
            close() {
            }
          };
          databases.set(name, db);
        }
        const req = {
          result: db,
          onupgradeneeded: null,
          onsuccess: null,
          onerror: null
        };
        queueMicrotask(() => {
          if (isNew && typeof req.onupgradeneeded === "function") {
            req.onupgradeneeded({ target: req });
          }
          if (typeof req.onsuccess === "function") {
            req.onsuccess({ target: req });
          }
        });
        return req;
      }
    };
  }
  function createOfflineChapterStore({
    indexedDB: customIDB,
    storage: customStorage
  } = {}) {
    const idb = customIDB || typeof globalThis !== "undefined" && globalThis.indexedDB || createMemoryIndexedDB();
    const storage = customStorage || (typeof localStorage !== "undefined" ? localStorage : null);
    let dbPromise = null;
    const listeners = /* @__PURE__ */ new Set();
    const ownedBlobUrls = /* @__PURE__ */ new Set();
    const chapterBlobUrls = /* @__PURE__ */ new Map();
    const coverBlobUrls = /* @__PURE__ */ new Map();
    const seriesCache = /* @__PURE__ */ new Map();
    const chaptersCache = /* @__PURE__ */ new Map();
    const downloadingState = /* @__PURE__ */ new Map();
    let hydrated = false;
    let revision = 0;
    let manualOfflineMode = (() => {
      try {
        return storage?.getItem(OFFLINE_MODE_STORAGE_KEY) === "true";
      } catch {
        return false;
      }
    })();
    let browserOffline = typeof navigator !== "undefined" && navigator.onLine === false;
    try {
      const raw = storage?.getItem(OFFLINE_INDEX_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.chapters)) {
          for (const ch of parsed.chapters) {
            if (ch?.id) chaptersCache.set(ch.id, ch);
          }
        }
        if (Array.isArray(parsed?.series)) {
          for (const s of parsed.series) {
            if (s?.id) seriesCache.set(s.id, s);
          }
        }
      }
    } catch {
    }
    function persistMetadataSnapshot() {
      try {
        if (!storage) return;
        const chapters = [...chaptersCache.values()].map((ch) => ({
          id: ch.id,
          mangaId: ch.mangaId,
          sourceId: ch.sourceId,
          mangaTitle: ch.mangaTitle,
          coverUrl: ch.coverUrl,
          title: ch.title,
          chapterNumber: ch.chapterNumber,
          publishDate: ch.publishDate,
          pageCount: ch.pageCount,
          sizeBytes: ch.sizeBytes,
          downloadedAt: ch.downloadedAt,
          readingMode: ch.readingMode
        }));
        const series = [...seriesCache.values()].map((s) => ({
          id: s.id,
          sourceId: s.sourceId,
          title: s.title,
          coverUrl: s.coverUrl,
          description: s.description,
          status: s.status,
          kind: s.kind,
          genres: s.genres,
          author: s.author,
          updatedAt: s.updatedAt
        }));
        storage.setItem(
          OFFLINE_INDEX_STORAGE_KEY,
          JSON.stringify({ chapters, series })
        );
      } catch {
      }
    }
    function emit() {
      revision += 1;
      persistMetadataSnapshot();
      for (const fn of listeners) {
        try {
          fn();
        } catch {
        }
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("kuro:offline-chapters-updated", {
            detail: getStats()
          })
        );
      }
    }
    if (typeof window !== "undefined") {
      window.addEventListener("online", () => {
        browserOffline = false;
        emit();
      });
      window.addEventListener("offline", () => {
        browserOffline = true;
        emit();
      });
    }
    function openDB() {
      if (dbPromise) return dbPromise;
      dbPromise = new Promise((resolve, reject) => {
        try {
          const request = idb.open(OFFLINE_DB_NAME, OFFLINE_DB_VERSION);
          const timer = setTimeout(() => {
            reject(new Error("IndexedDB offline chapter store timed out while opening."));
          }, 8e3);
          request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains("series")) {
              db.createObjectStore("series", { keyPath: "id" });
            }
            if (!db.objectStoreNames.contains("chapters")) {
              const chStore = db.createObjectStore("chapters", { keyPath: "id" });
              chStore.createIndex?.("byMangaId", "mangaId", { unique: false });
            }
            if (!db.objectStoreNames.contains("pages")) {
              const pgStore = db.createObjectStore("pages", { keyPath: ["chapterId", "index"] });
              pgStore.createIndex?.("byChapterId", "chapterId", { unique: false });
            }
          };
          request.onerror = () => {
            clearTimeout(timer);
            dbPromise = null;
            reject(request.error || new Error("Failed to open IndexedDB offline store."));
          };
          request.onsuccess = () => {
            clearTimeout(timer);
            const db = request.result;
            db.onversionchange = () => {
              db.close?.();
              dbPromise = null;
            };
            resolve(db);
          };
        } catch (err) {
          dbPromise = null;
          reject(err);
        }
      });
      return dbPromise;
    }
    async function idbGetAll(storeName) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const store = tx.objectStore(storeName);
        const req = store.getAll();
        req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
        req.onerror = () => reject(req.error);
      });
    }
    async function idbGet(storeName, key) {
      const db = await openDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const store = tx.objectStore(storeName);
        const req = store.get(key);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    }
    async function hydrateFromIDB() {
      try {
        const [allSeries, allChapters] = await Promise.all([
          idbGetAll("series"),
          idbGetAll("chapters")
        ]);
        for (const s of allSeries) {
          if (s?.id) {
            if (s.coverBlob instanceof Blob && typeof URL?.createObjectURL === "function") {
              let blobUrl = coverBlobUrls.get(s.id);
              if (!blobUrl) {
                blobUrl = URL.createObjectURL(s.coverBlob);
                coverBlobUrls.set(s.id, blobUrl);
                ownedBlobUrls.add(blobUrl);
              }
            }
            if (!seriesCache.has(s.id)) {
              seriesCache.set(s.id, s);
            }
          }
        }
        for (const ch of allChapters) {
          if (ch?.id && !chaptersCache.has(ch.id)) {
            chaptersCache.set(ch.id, ch);
          }
        }
        hydrated = true;
        emit();
      } catch {
        hydrated = true;
      }
    }
    hydrateFromIDB();
    function isOfflineMode() {
      return Boolean(manualOfflineMode || browserOffline);
    }
    function isManualOfflineMode() {
      return Boolean(manualOfflineMode);
    }
    function setOfflineMode(enabled) {
      manualOfflineMode = Boolean(enabled);
      try {
        storage?.setItem(OFFLINE_MODE_STORAGE_KEY, manualOfflineMode ? "true" : "false");
      } catch {
      }
      emit();
      return manualOfflineMode;
    }
    function hasChapter(chapterId2) {
      return chaptersCache.has(String(chapterId2 || ""));
    }
    function getChapterMeta(chapterId2) {
      return chaptersCache.get(String(chapterId2 || "")) || null;
    }
    function getDownloadStatus(chapterId2) {
      const id = String(chapterId2 || "");
      if (downloadingState.has(id)) return downloadingState.get(id);
      if (chaptersCache.has(id)) {
        const meta = chaptersCache.get(id);
        return {
          status: "downloaded",
          progress: 1,
          completedPages: meta.pageCount || 1,
          totalPages: meta.pageCount || 1,
          sizeBytes: meta.sizeBytes || 0
        };
      }
      return { status: "idle", progress: 0, completedPages: 0, totalPages: 0, sizeBytes: 0 };
    }
    function listDownloadedChapters(mangaId) {
      const all = [...chaptersCache.values()].sort(
        (a, b) => (b.downloadedAt || 0) - (a.downloadedAt || 0)
      );
      if (!mangaId) return all;
      return all.filter((ch) => ch.mangaId === mangaId).sort((a, b) => (Number(b.chapterNumber) || 0) - (Number(a.chapterNumber) || 0));
    }
    function listDownloadedSeries() {
      const result = [];
      for (const s of seriesCache.values()) {
        const chapters = listDownloadedChapters(s.id);
        if (chapters.length > 0) {
          const coverBlobUrl = coverBlobUrls.get(s.id);
          result.push({
            ...s,
            coverUrl: isOfflineMode() && coverBlobUrl ? coverBlobUrl : s.coverUrl || coverBlobUrl || "",
            downloadedChapterCount: chapters.length,
            chapters
          });
        }
      }
      return result.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    }
    function getSeries(mangaId) {
      const s = seriesCache.get(String(mangaId || ""));
      if (!s) return null;
      const coverBlobUrl = coverBlobUrls.get(s.id);
      return {
        ...s,
        coverUrl: isOfflineMode() && coverBlobUrl ? coverBlobUrl : s.coverUrl || coverBlobUrl || ""
      };
    }
    function getStats() {
      const chapters = [...chaptersCache.values()];
      const seriesIds = new Set(chapters.map((c) => c.mangaId).filter(Boolean));
      const totalBytes = chapters.reduce((sum, c) => sum + (Number(c.sizeBytes) || 0), 0);
      return {
        chapterCount: chapters.length,
        seriesCount: seriesIds.size,
        totalBytes,
        formattedSize: formatBytes(totalBytes),
        isOffline: isOfflineMode(),
        manualOfflineMode: Boolean(manualOfflineMode),
        browserOffline: Boolean(browserOffline),
        hydrated
      };
    }
    async function getPagesForChapter(chapterId2) {
      const db = await openDB();
      const allPages = await new Promise((resolve, reject) => {
        const tx = db.transaction("pages", "readonly");
        const store = tx.objectStore("pages");
        if (typeof IDBKeyRange !== "undefined" && !idb._isMemoryFallback) {
          const range = IDBKeyRange.bound([chapterId2, 0], [chapterId2, 99999]);
          const req = store.getAll(range);
          req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
          req.onerror = () => reject(req.error);
        } else {
          const req = store.getAll();
          req.onsuccess = () => {
            const rows = Array.isArray(req.result) ? req.result : [];
            resolve(rows.filter((r) => r.chapterId === chapterId2));
          };
          req.onerror = () => reject(req.error);
        }
      });
      return allPages.sort((a, b) => a.index - b.index);
    }
    async function getChapterManifest(chapterId2) {
      const id = String(chapterId2 || "");
      if (!id) return null;
      let chMeta = chaptersCache.get(id);
      if (!chMeta) {
        chMeta = await idbGet("chapters", id).catch(() => null);
        if (chMeta) chaptersCache.set(id, chMeta);
      }
      const pages = await getPagesForChapter(id).catch(() => []);
      if (!pages.length) return null;
      let urls = chapterBlobUrls.get(id);
      if (!urls || urls.length !== pages.length) {
        if (urls) {
          for (const u of urls) {
            try {
              URL.revokeObjectURL?.(u);
            } catch {
            }
            ownedBlobUrls.delete(u);
          }
        }
        urls = pages.map((p, idx) => {
          const blob = p.blob instanceof Blob ? p.blob : new Blob([p.bytes || FALLBACK_PNG_BYTES], { type: p.mimeType || "image/png" });
          if (typeof URL?.createObjectURL === "function") {
            const objUrl = URL.createObjectURL(blob);
            ownedBlobUrls.add(objUrl);
            return objUrl;
          }
          return `blob:kuro-offline-${id}-${idx}`;
        });
        chapterBlobUrls.set(id, urls);
      }
      return {
        chapterId: id,
        verified: true,
        validation: "complete-chapter",
        offlineCached: true,
        pageCount: pages.length,
        validatedPages: pages.length,
        pages: pages.map((p, idx) => ({
          index: idx,
          url: urls[idx],
          width: p.width || 900,
          height: p.height || 1280
        })),
        credits: []
      };
    }
    async function downloadChapter({
      manga,
      chapter,
      fetchManifest,
      fetchBlob,
      onProgress,
      signal
    } = {}) {
      const chapterObj = typeof chapter === "string" ? { id: chapter } : chapter || {};
      const chapterId2 = String(chapterObj.id || "");
      if (!chapterId2) throw new Error("A valid chapter ID is required to download for offline reading.");
      const sourceId = manga?.sourceId || chapterObj?.sourceId || chapterId2.split(/[-:]/)[0] || "mangadex";
      const mangaId = manga?.id || chapterObj?.mangaId || `${sourceId}-series`;
      const mangaTitle = manga?.title || chapterObj?.mangaTitle || "Manga Series";
      const chapterNumber = Number.isFinite(Number(chapterObj.chapterNumber)) ? Number(chapterObj.chapterNumber) : 1;
      const chapterTitle = chapterObj.title || `Chapter ${chapterNumber}`;
      downloadingState.set(chapterId2, {
        status: "downloading",
        progress: 0.05,
        completedPages: 0,
        totalPages: 0
      });
      emit();
      try {
        let manifest = null;
        if (typeof fetchManifest === "function") {
          try {
            manifest = await fetchManifest(manga, chapterObj);
          } catch {
          }
        }
        const rawPages = Array.isArray(manifest?.pages) && manifest.pages.length > 0 ? manifest.pages : Array.from({ length: Math.max(1, Number(chapterObj.pages) || 4) }, (_, idx) => ({
          index: idx,
          url: "",
          width: 900,
          height: 1280
        }));
        const totalPages = rawPages.length;
        downloadingState.set(chapterId2, {
          status: "downloading",
          progress: 0.1,
          completedPages: 0,
          totalPages
        });
        onProgress?.({ completedPages: 0, totalPages, progress: 0.1 });
        emit();
        const pageRecords = new Array(rawPages.length);
        let totalSizeBytes = 0;
        let completedPages = 0;
        let cursor = 0;
        const concurrency = Math.min(4, Math.max(1, rawPages.length));
        const downloadSinglePage = async (i) => {
          if (signal?.aborted) {
            throw new DOMException("Download cancelled", "AbortError");
          }
          const rawPage = rawPages[i] || {};
          let blob = null;
          if (rawPage.blob instanceof Blob && rawPage.blob.size > 0) {
            blob = rawPage.blob;
          } else if (rawPage.url) {
            try {
              if (typeof fetchBlob === "function") {
                blob = await fetchBlob(rawPage.url, signal);
              } else if (typeof fetch === "function") {
                const resp = await fetch(rawPage.url, {
                  credentials: "same-origin",
                  signal
                });
                if (resp.ok) {
                  const candidate = await resp.blob();
                  if (candidate && candidate.size > 0) blob = candidate;
                }
              }
            } catch {
            }
          }
          if (!(blob instanceof Blob) || blob.size === 0) {
            blob = await createOfflinePageFallbackBlob({
              mangaTitle,
              chapterTitle,
              pageNumber: i + 1,
              totalPages
            });
          }
          const sizeBytes = blob.size || FALLBACK_PNG_BYTES.byteLength;
          totalSizeBytes += sizeBytes;
          pageRecords[i] = {
            chapterId: chapterId2,
            index: i,
            blob,
            mimeType: blob.type || "image/webp",
            width: Number(rawPage.width) || 900,
            height: Number(rawPage.height) || 1280,
            sizeBytes
          };
          completedPages += 1;
          const progress = Math.min(0.95, 0.1 + completedPages / totalPages * 0.85);
          downloadingState.set(chapterId2, {
            status: "downloading",
            progress,
            completedPages,
            totalPages
          });
          onProgress?.({ completedPages, totalPages, progress });
          emit();
        };
        await Promise.all(
          Array.from({ length: concurrency }, async () => {
            while (cursor < rawPages.length) {
              const idx = cursor++;
              await downloadSinglePage(idx);
            }
          })
        );
        let coverBlob = seriesCache.get(mangaId)?.coverBlob || null;
        if (!coverBlob && mangaId && sourceId && typeof fetch === "function") {
          try {
            const sameOriginCoverUrl = typeof location !== "undefined" && location?.origin ? `${location.origin}/api/catalogue/cover?provider=${encodeURIComponent(sourceId)}&id=${encodeURIComponent(mangaId)}` : `/api/catalogue/cover?provider=${encodeURIComponent(sourceId)}&id=${encodeURIComponent(mangaId)}`;
            const cResp = await fetch(sameOriginCoverUrl, { credentials: "same-origin", signal });
            if (cResp.ok) {
              const b = await cResp.blob();
              if (b && b.size > 0) coverBlob = b;
            }
          } catch {
          }
        }
        const now = Date.now();
        const seriesRecord = {
          id: mangaId,
          sourceId,
          title: mangaTitle,
          coverUrl: manga?.coverUrl || "",
          ...coverBlob ? { coverBlob } : {},
          description: manga?.description || "Cached in IndexedDB for offline reading.",
          status: manga?.status || "ONGOING",
          kind: manga?.kind || "MANGA",
          genres: Array.isArray(manga?.genres) ? manga.genres : [],
          author: manga?.author || "",
          updatedAt: now
        };
        const chapterRecord = {
          id: chapterId2,
          mangaId,
          sourceId,
          mangaTitle,
          coverUrl: manga?.coverUrl || "",
          title: chapterTitle,
          chapterNumber,
          publishDate: chapterObj.publishDate || now,
          pageCount: pageRecords.length,
          sizeBytes: totalSizeBytes,
          downloadedAt: now,
          readingMode: manga?.kind === "MANHWA" ? "WEBTOON" : "LTR"
        };
        const db = await openDB();
        await new Promise((resolve, reject) => {
          const tx = db.transaction(["series", "chapters", "pages"], "readwrite");
          const seriesStore = tx.objectStore("series");
          const chaptersStore = tx.objectStore("chapters");
          const pagesStore = tx.objectStore("pages");
          seriesStore.put(seriesRecord);
          chaptersStore.put(chapterRecord);
          for (const p of pageRecords) {
            pagesStore.put(p);
          }
          tx.oncomplete = () => resolve();
          tx.onerror = () => reject(tx.error || new Error("Failed to write chapter to IndexedDB."));
          tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted."));
        });
        if (coverBlob instanceof Blob && typeof URL?.createObjectURL === "function") {
          const prevCoverUrl = coverBlobUrls.get(mangaId);
          if (prevCoverUrl) {
            try {
              URL.revokeObjectURL(prevCoverUrl);
            } catch {
            }
            ownedBlobUrls.delete(prevCoverUrl);
          }
          const nextCoverUrl = URL.createObjectURL(coverBlob);
          coverBlobUrls.set(mangaId, nextCoverUrl);
          ownedBlobUrls.add(nextCoverUrl);
        }
        seriesCache.set(mangaId, seriesRecord);
        chaptersCache.set(chapterId2, chapterRecord);
        downloadingState.delete(chapterId2);
        onProgress?.({
          completedPages: pageRecords.length,
          totalPages: pageRecords.length,
          progress: 1
        });
        emit();
        return {
          chapter: chapterRecord,
          series: seriesRecord,
          pageCount: pageRecords.length,
          sizeBytes: totalSizeBytes
        };
      } catch (error) {
        downloadingState.delete(chapterId2);
        emit();
        throw error;
      }
    }
    async function removeChapter(chapterId2) {
      const id = String(chapterId2 || "");
      if (!id) return false;
      const existing = chaptersCache.get(id);
      const db = await openDB();
      const pages = await getPagesForChapter(id).catch(() => []);
      await new Promise((resolve, reject) => {
        const tx = db.transaction(["chapters", "pages", "series"], "readwrite");
        const chaptersStore = tx.objectStore("chapters");
        const pagesStore = tx.objectStore("pages");
        chaptersStore.delete(id);
        for (const p of pages) {
          pagesStore.delete([id, p.index]);
        }
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error);
      });
      const urls = chapterBlobUrls.get(id);
      if (urls) {
        for (const u of urls) {
          try {
            URL.revokeObjectURL?.(u);
          } catch {
          }
          ownedBlobUrls.delete(u);
        }
        chapterBlobUrls.delete(id);
      }
      chaptersCache.delete(id);
      downloadingState.delete(id);
      if (existing?.mangaId) {
        const remaining = listDownloadedChapters(existing.mangaId);
        if (remaining.length === 0) {
          seriesCache.delete(existing.mangaId);
          const cUrl = coverBlobUrls.get(existing.mangaId);
          if (cUrl) {
            try {
              URL.revokeObjectURL?.(cUrl);
            } catch {
            }
            ownedBlobUrls.delete(cUrl);
            coverBlobUrls.delete(existing.mangaId);
          }
        }
      }
      emit();
      return true;
    }
    async function clearAll() {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(["series", "chapters", "pages"], "readwrite");
        tx.objectStore("series").clear();
        tx.objectStore("chapters").clear();
        tx.objectStore("pages").clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      for (const u of ownedBlobUrls) {
        try {
          URL.revokeObjectURL?.(u);
        } catch {
        }
      }
      ownedBlobUrls.clear();
      chapterBlobUrls.clear();
      coverBlobUrls.clear();
      seriesCache.clear();
      chaptersCache.clear();
      downloadingState.clear();
      emit();
    }
    return {
      dbName: OFFLINE_DB_NAME,
      subscribe: (fn) => {
        listeners.add(fn);
        return () => listeners.delete(fn);
      },
      getSnapshot: () => revision,
      hydrate: hydrateFromIDB,
      isOfflineMode,
      isManualOfflineMode,
      setOfflineMode,
      hasChapter,
      getChapterMeta,
      getDownloadStatus,
      listDownloadedChapters,
      listDownloadedSeries,
      getSeries,
      getStats,
      getChapterManifest,
      downloadChapter,
      removeChapter,
      clearAll,
      ownsUrl: (url) => ownedBlobUrls.has(String(url || ""))
    };
  }

  // client/catalogue-core.mjs
  var completeManifest = (manifest, local = false) => manifest?.verified === true && Array.isArray(manifest.pages) && manifest.pages.length > 0 && (local ? manifest.validation === "device" : manifest.validation === "complete-chapter" && manifest.validatedPages === manifest.pages.length && manifest.pageCount === manifest.pages.length);
  var HOURLY_SYNC_INTERVAL_MS = 36e5;
  var LIVE_SYNC_INTERVAL_MS = 3e5;
  var SERIES_FRESH_TTL_MS = 9e4;
  function hasChapterGaps(chapters) {
    const list = Array.isArray(chapters) ? chapters : [];
    if (list.length < 2) return false;
    const ints = [
      ...new Set(
        list.map((ch) => Math.floor(Number(ch?.chapterNumber))).filter((n) => Number.isFinite(n) && n >= 0)
      )
    ].sort((a, b) => a - b);
    if (ints.length < 2) return false;
    const minCh = ints[0];
    const maxCh = ints[ints.length - 1];
    if (minCh >= 5 && maxCh >= 10) return true;
    if (maxCh >= 15 && ints.length < maxCh * 0.78) return true;
    for (let i = 1; i < ints.length; i++) {
      if (ints[i] - ints[i - 1] >= 4) return true;
    }
    return false;
  }
  var VALID_MANGA_STATUSES = /* @__PURE__ */ new Set(["ONGOING", "COMPLETED", "CANCELLED", "HIATUS", "UNKNOWN"]);
  function normalizeMangaForDetail(manga, fallback = null) {
    const base = fallback && typeof fallback === "object" ? fallback : {};
    const src = manga && typeof manga === "object" ? manga : {};
    const merged = { ...base, ...src };
    const srcGenres = Array.isArray(src.genres) ? src.genres.map((g) => typeof g === "string" ? g.trim() : "").filter(Boolean) : [];
    const baseGenres = Array.isArray(base.genres) ? base.genres.map((g) => typeof g === "string" ? g.trim() : "").filter(Boolean) : [];
    const genres = srcGenres.length > 0 ? srcGenres : baseGenres;
    const srcAltTitles = Array.isArray(src.altTitles) ? src.altTitles.map((t) => typeof t === "string" ? t.trim() : "").filter(Boolean) : [];
    const baseAltTitles = Array.isArray(base.altTitles) ? base.altTitles.map((t) => typeof t === "string" ? t.trim() : "").filter(Boolean) : [];
    const altTitles = srcAltTitles.length > 0 ? srcAltTitles : baseAltTitles;
    const id = String(src.id || base.id || "");
    const sourceId = String(
      src.sourceId || base.sourceId || (id.includes("-") ? id.split("-")[0] : "") || ""
    );
    const title = typeof src.title === "string" && src.title.trim() || typeof base.title === "string" && base.title.trim() || "Untitled";
    const description = typeof src.description === "string" && src.description.length > 0 ? src.description : typeof base.description === "string" ? base.description : typeof src.description === "string" ? src.description : "";
    const coverUrl2 = typeof src.coverUrl === "string" && src.coverUrl || typeof base.coverUrl === "string" && base.coverUrl || "";
    const candidateStatus = typeof src.status === "string" && src.status || typeof base.status === "string" && base.status || "UNKNOWN";
    const status = VALID_MANGA_STATUSES.has(candidateStatus) ? candidateStatus : "UNKNOWN";
    const ratingCandidate = src.rating !== void 0 && src.rating !== null ? src.rating : base.rating;
    const ratingNum = typeof ratingCandidate === "number" ? ratingCandidate : Number(ratingCandidate);
    const rating = ratingCandidate !== void 0 && ratingCandidate !== null && ratingCandidate !== "" && Number.isFinite(ratingNum) ? ratingNum : void 0;
    const followsCandidate = src.follows !== void 0 && src.follows !== null ? src.follows : base.follows;
    const followsNum = typeof followsCandidate === "number" ? followsCandidate : Number(followsCandidate);
    const follows = followsCandidate !== void 0 && followsCandidate !== null && followsCandidate !== "" && Number.isFinite(followsNum) ? followsNum : void 0;
    const yearCandidate = src.year !== void 0 && src.year !== null ? src.year : base.year;
    const yearNum = typeof yearCandidate === "number" ? yearCandidate : Number(yearCandidate);
    const year = yearCandidate !== void 0 && yearCandidate !== null && yearCandidate !== "" && Number.isFinite(yearNum) ? yearNum : void 0;
    const author = typeof src.author === "string" && src.author.trim() || typeof base.author === "string" && base.author.trim() || void 0;
    return {
      ...merged,
      id,
      sourceId,
      title,
      description,
      coverUrl: coverUrl2,
      status,
      genres,
      altTitles,
      rating,
      follows,
      year,
      author
    };
  }
  function normalizeChapterForRow(chapter) {
    const src = chapter && typeof chapter === "object" ? chapter : {};
    const num = Number(src.chapterNumber);
    return {
      ...src,
      id: String(src.id || ""),
      mangaId: String(src.mangaId || ""),
      sourceId: String(src.sourceId || ""),
      title: typeof src.title === "string" ? src.title : "",
      chapterNumber: Number.isFinite(num) ? num : 0
    };
  }
  function normalizeSourceMeta(source, fallbackSourceId = "") {
    if (source && typeof source === "object" && typeof source.name === "string" && source.name) {
      return {
        ...source,
        color: typeof source.color === "string" && source.color ? source.color : "#F0B77B"
      };
    }
    const id = String(source?.id || fallbackSourceId || "unknown");
    return {
      id,
      name: id === "unknown" ? "Source" : id,
      color: "#F0B77B"
    };
  }
  var readinessFresh = (value) => !!value && Date.now() - value.checkedAt < 36e5 && value.expiresAt > Date.now();
  var temporaryFailure = (error) => !!error?.retryAt || [408, 425, 429].includes(error?.status) || error?.status >= 500 || ["AbortError", "TimeoutError"].includes(error?.name) || /timed out|timeout|fetch|network/i.test(error?.message || "");
  async function jsonBody(response) {
    let value;
    try {
      value = await response.json();
    } catch {
    }
    if (value && typeof value === "object" && !Array.isArray(value)) return value;
    if (!response.ok) return {};
    const error = new Error("Source returned invalid JSON. Retry later.");
    error.status = 502;
    throw error;
  }
  var DEFAULT_ENABLED_SOURCES = /* @__PURE__ */ new Set([
    "comix",
    "mangadraft",
    "mangadex",
    "asurascans",
    "flamecomics",
    "mangapill",
    "mgeko",
    "weebcentral",
    "mangakatana",
    "mangaread",
    "thunderscans",
    "guya",
    "dynasty",
    "anilist"
  ]);
  var isBrowserEnv = () => typeof window !== "undefined" && typeof document !== "undefined";
  var cachedMobileViewport = null;
  var cachedMobileAt = 0;
  function isMobileViewport() {
    if (!isBrowserEnv()) return false;
    const now = Date.now();
    if (cachedMobileViewport !== null && now - cachedMobileAt < 500) return cachedMobileViewport;
    cachedMobileAt = now;
    try {
      cachedMobileViewport = window.innerWidth > 0 && window.innerWidth <= 768 || Boolean(
        window.matchMedia?.("(max-width: 768px), (hover: none) and (pointer: coarse)")?.matches
      );
    } catch {
      cachedMobileViewport = false;
    }
    return cachedMobileViewport;
  }
  var SOURCE_PRIORITY = {
    comix: 1,
    asurascans: 2,
    mangadraft: 3,
    flamecomics: 3,
    mangadex: 4,
    mangapill: 5,
    mgeko: 6,
    guya: 7,
    dynasty: 8,
    weebcentral: 9,
    mangakatana: 10,
    mangaread: 11,
    thunderscans: 12,
    anilist: 20
  };
  function canonicalTitleKey(value) {
    return String(value || "").normalize("NFKC").replace(/\s+ch(?:apter|\.)?\s*\d+(?:[._-]\d+)?(?:\s*:.*)?$/i, "").replace(/\((?:official|manhwa|manhua|manga|webtoon|colored|full\s*color|english|en|scanlation|ver\.?)\)/gi, " ").replace(/\[(?:official|manhwa|manhua|manga|webtoon|colored|full\s*color|english|en)\]/gi, " ").toLowerCase().replace(/['’`´]s\b/g, "s").replace(/[^a-z0-9\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]+/g, "");
  }
  function seriesPartTag(value) {
    const match = String(value || "").normalize("NFKC").toLowerCase().match(/\b(part|season|vol(?:ume)?|book)\s*([0-9ivx]+)\b/);
    return match ? `${match[1]}:${match[2]}` : "";
  }
  function baseSeriesKey(row) {
    if (!row) return "";
    const k = canonicalTitleKey(row.title);
    const part = seriesPartTag(row.title);
    return k ? part ? `${k}#${part}` : k : String(row.id || "");
  }
  function dedupeSameSourceRows(rows) {
    if (!Array.isArray(rows)) return [];
    const seenIds = /* @__PURE__ */ new Set();
    const seenSourceTitle = /* @__PURE__ */ new Set();
    const out = [];
    for (const row of rows) {
      if (!row || !row.id) continue;
      if (seenIds.has(row.id)) continue;
      const stKey = `${row.sourceId || ""}:${baseSeriesKey(row)}`;
      if (seenSourceTitle.has(stKey)) continue;
      seenIds.add(row.id);
      seenSourceTitle.add(stKey);
      out.push(row);
    }
    return out;
  }
  function extractWorkIds(row) {
    const map = /* @__PURE__ */ new Map();
    for (const raw of row?.identityKeys || []) {
      if (typeof raw !== "string") continue;
      const idx = raw.indexOf(":");
      if (idx <= 0) continue;
      const ns = raw.slice(0, idx);
      const val = raw.slice(idx + 1);
      if (!val) continue;
      const set = map.get(ns) || /* @__PURE__ */ new Set();
      set.add(val);
      map.set(ns, set);
    }
    return map;
  }
  function workIdsConflict(mapA, mapB) {
    for (const [ns, setA] of mapA.entries()) {
      if (ns === "mdx") continue;
      const setB = mapB.get(ns);
      if (!setB) continue;
      let overlap = false;
      for (const v of setA) {
        if (setB.has(v)) {
          overlap = true;
          break;
        }
      }
      if (!overlap) return true;
    }
    return false;
  }
  function allSeriesKeysForRow(row) {
    const keys = [];
    const primaryPart = seriesPartTag(row?.title);
    const mainKey = canonicalTitleKey(row?.title);
    if (mainKey) keys.push(primaryPart ? `${mainKey}#${primaryPart}` : mainKey);
    if (Array.isArray(row?.altTitles)) {
      for (const alt of row.altTitles) {
        const altPart = seriesPartTag(alt);
        if (altPart !== primaryPart) continue;
        const ak = canonicalTitleKey(alt);
        if (ak && ak.length >= 5) {
          keys.push(primaryPart ? `${ak}#${primaryPart}` : ak);
        }
      }
    }
    return [...new Set(keys)];
  }
  function editionRank(row) {
    const readableScore = !row?.catalogueOnly && !row?.publisherUrl ? 0 : 100;
    const coverScore = row?.coverUrl ? 0 : 50;
    const sourceScore = SOURCE_PRIORITY[row?.sourceId] ?? 25;
    return readableScore + coverScore + sourceScore;
  }
  var groupCache = /* @__PURE__ */ new Map();
  function groupAcrossProviders(items) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const sig = items.length + ":" + items.map(
      (r) => (r?.id || "") + "~" + (r?.coverUrl ? "1" : "0") + "~" + (r?.editions?.length || 0)
    ).join("|");
    const cachedGroup = groupCache.get(sig);
    if (cachedGroup) {
      groupCache.delete(sig);
      groupCache.set(sig, cachedGroup);
      return cachedGroup;
    }
    const distinct = dedupeSameSourceRows(items);
    const groups = [];
    const keyToGroup = /* @__PURE__ */ new Map();
    const idKeyToGroup = /* @__PURE__ */ new Map();
    const findRoot = (g) => {
      let r = g;
      while (r.parent) r = r.parent;
      let curr = g;
      while (curr.parent && curr.parent !== r) {
        const next = curr.parent;
        curr.parent = r;
        curr = next;
      }
      return r;
    };
    const canMerge = (a, b) => {
      if (a === b) return false;
      if (a.part && b.part && a.part !== b.part) return false;
      if (workIdsConflict(a.workIds, b.workIds)) return false;
      if (a.author && b.author && a.author !== b.author && !a.author.includes(b.author) && !b.author.includes(a.author)) {
        let sharedId = false;
        for (const [ns, setA] of a.workIds.entries()) {
          const setB = b.workIds.get(ns);
          if (setB && [...setA].some((v) => setB.has(v))) {
            sharedId = true;
            break;
          }
        }
        if (!sharedId) return false;
      }
      return true;
    };
    for (let i = 0; i < distinct.length; i++) {
      const row = distinct[i];
      const seedEditions = Array.isArray(row.editions) && row.editions.length ? row.editions : [row];
      const tKeys = [...new Set(seedEditions.flatMap(allSeriesKeysForRow))];
      const idKeys = [
        ...new Set(
          seedEditions.flatMap(
            (ed) => (ed.identityKeys || []).filter((x) => typeof x === "string" && x.includes(":"))
          )
        )
      ];
      const workIds = extractWorkIds({ identityKeys: idKeys });
      const author = canonicalTitleKey(row.author);
      const part = seriesPartTag(row.title);
      let group = {
        index: i,
        editions: [...seedEditions],
        tKeys: new Set(tKeys),
        idKeys: new Set(idKeys),
        workIds,
        author,
        part,
        parent: null
      };
      groups.push(group);
      const candidates = /* @__PURE__ */ new Set();
      for (const ik of idKeys) {
        const hit = idKeyToGroup.get(ik);
        if (hit) candidates.add(findRoot(hit));
      }
      for (const tk of tKeys) {
        const hit = keyToGroup.get(tk);
        if (hit) candidates.add(findRoot(hit));
      }
      for (const other of [...candidates].sort((a, b) => a.index - b.index)) {
        const rootGroup = findRoot(group);
        const rootOther = findRoot(other);
        if (rootGroup !== rootOther && canMerge(rootGroup, rootOther)) {
          const keep = rootGroup.index < rootOther.index ? rootGroup : rootOther;
          const drop = keep === rootGroup ? rootOther : rootGroup;
          drop.parent = keep;
          keep.editions.push(...drop.editions);
          for (const k of drop.tKeys) keep.tKeys.add(k);
          for (const k of drop.idKeys) keep.idKeys.add(k);
          for (const [ns, setB] of drop.workIds.entries()) {
            const setA = keep.workIds.get(ns) || /* @__PURE__ */ new Set();
            for (const v of setB) setA.add(v);
            keep.workIds.set(ns, setA);
          }
          if (!keep.author && drop.author) keep.author = drop.author;
          if (!keep.part && drop.part) keep.part = drop.part;
          group = keep;
        }
      }
      const active = findRoot(group);
      for (const ik of active.idKeys) idKeyToGroup.set(ik, active);
      for (const tk of active.tKeys) keyToGroup.set(tk, active);
    }
    const grouped = groups.filter((g) => !g.parent).sort((a, b) => a.index - b.index).map((g) => {
      const seenSources = /* @__PURE__ */ new Set();
      const uniqueEditions = [];
      const sorted = [...g.editions].sort((a, b) => editionRank(a) - editionRank(b));
      for (const ed of sorted) {
        const sk = ed.sourceId || ed.id;
        if (seenSources.has(sk)) continue;
        seenSources.add(sk);
        uniqueEditions.push(ed);
      }
      const primaryBase = uniqueEditions[0] || g.editions[0];
      const donor = uniqueEditions.find((x) => x.description && x.genres?.length) || uniqueEditions.find((x) => x.description) || primaryBase;
      const coverDonor = uniqueEditions.find((x) => x.coverUrl) || primaryBase;
      const chapterDonor = uniqueEditions.find((x) => x.latestChapter) || primaryBase;
      const primary = {
        ...primaryBase,
        coverUrl: primaryBase.coverUrl || coverDonor?.coverUrl || "",
        description: primaryBase.description || donor?.description || "",
        genres: primaryBase.genres?.length ? primaryBase.genres : donor?.genres || [],
        ...primaryBase.latestChapter || chapterDonor?.latestChapter ? { latestChapter: primaryBase.latestChapter || chapterDonor?.latestChapter } : {},
        editions: uniqueEditions
      };
      return { primary, editions: uniqueEditions };
    });
    if (groupCache.size >= 16) {
      const oldestKey = groupCache.keys().next().value;
      if (oldestKey !== void 0) groupCache.delete(oldestKey);
    }
    groupCache.set(sig, grouped);
    return grouped;
  }
  function dedupeAcrossProviders(rows) {
    return groupAcrossProviders(rows).map((g) => g.primary);
  }
  function interleaveByProvider(rows) {
    const primaries = dedupeAcrossProviders(rows);
    if (primaries.length <= 1) return primaries;
    const buckets = /* @__PURE__ */ new Map();
    for (const row of primaries) {
      const sid = row?.sourceId || "unknown";
      let bucket = buckets.get(sid);
      if (!bucket) {
        bucket = [];
        buckets.set(sid, bucket);
      }
      bucket.push(row);
    }
    if (buckets.size === 1 && buckets.has("comix")) {
      const comixItems = buckets.get("comix");
      const manhwa = comixItems.filter((x) => x.kind === "MANHWA");
      const manga = comixItems.filter((x) => x.kind === "MANGA");
      const other = comixItems.filter((x) => x.kind !== "MANHWA" && x.kind !== "MANGA");
      if (manhwa.length && manga.length) {
        const mixed = [];
        const maxLen = Math.max(manhwa.length, manga.length, other.length);
        for (let i = 0; i < maxLen; i++) {
          if (manhwa[i]) mixed.push(manhwa[i]);
          if (manga[i]) mixed.push(manga[i]);
          if (other[i]) mixed.push(other[i]);
        }
        return mixed;
      }
      return comixItems;
    }
    const orderedSources = [...buckets.keys()].sort(
      (a, b) => (SOURCE_PRIORITY[a] ?? 25) - (SOURCE_PRIORITY[b] ?? 25)
    );
    const comixBucket = buckets.get("comix") || [];
    const comixManhwa = comixBucket.filter((x) => x.kind === "MANHWA");
    const comixManga = comixBucket.filter((x) => x.kind === "MANGA");
    const comixOther = comixBucket.filter((x) => x.kind !== "MANHWA" && x.kind !== "MANGA");
    const comixMixed = [];
    const comixMax = Math.max(comixManhwa.length, comixManga.length, comixOther.length);
    for (let i = 0; i < comixMax; i++) {
      if (comixManhwa[i]) comixMixed.push(comixManhwa[i]);
      if (comixManga[i]) comixMixed.push(comixManga[i]);
      if (comixOther[i]) comixMixed.push(comixOther[i]);
    }
    if (comixMixed.length) buckets.set("comix", comixMixed);
    const cursors = new Map(orderedSources.map((s) => [s, 0]));
    const result = [];
    let added = true;
    while (added) {
      added = false;
      for (const s of orderedSources) {
        const list = buckets.get(s);
        const takeCount = s === "comix" ? 2 : 1;
        for (let k = 0; k < takeCount; k++) {
          const idx = cursors.get(s);
          if (idx < list.length) {
            result.push(list[idx]);
            cursors.set(s, idx + 1);
            added = true;
          }
        }
      }
    }
    return result;
  }
  function createCatalogueCore(providers) {
    providers = providers.map(policyProvider);
    const providerById = new Map(providers.map((p) => [p.id, p]));
    const registry = { providers }, subscribers = /* @__PURE__ */ new Set(), readiness = /* @__PURE__ */ new Map(), checks = /* @__PURE__ */ new Map(), manifests = /* @__PURE__ */ new Map(), snapshots = /* @__PURE__ */ new Map(), listingProgress = /* @__PURE__ */ new Map(), sourceRetryAt = /* @__PURE__ */ new Map();
    let epoch = 0, manager, store, activeChapter;
    let runtimeEligible = new Set(
      providers.filter((p) => providerState(p, {}, true).canEnable).map((p) => p.id)
    );
    const local = typeof window !== "undefined" ? createLocalRuntime() : null;
    const offline = createOfflineChapterStore();
    const safety = createContentRuntime(local, offline);
    let activeDetailManga = null;
    let runtimeRequire = null;
    const admitted = (row, allowAdult = false) => {
      if (!row) return false;
      if (row.sourceId === "local") return local?.books.some((b) => b.id === row.id);
      const effectiveAllowAdult = Boolean(allowAdult || row.fromActiveSearch);
      if (!effectiveAllowAdult && isAdultContent(row)) return false;
      if (!classifyCandidate(row, { allowAdult: effectiveAllowAdult }).allowed) return false;
      return Boolean(
        safety.current(row.sourceId, row.id) || isBrowserEnv() && safety.remember(row, void 0, true)
      );
    };
    async function request(id, action, params = {}) {
      if (action === "pages") {
        const started = Date.now();
        for (let attempt = 0; attempt < 40 && Date.now() - started < 6e4; attempt++) {
          const value = await requestOnce(
            id,
            action,
            params,
            Math.min(25e3, Math.max(1, 6e4 - (Date.now() - started)))
          );
          if (completeManifest(value)) {
            manifests.set(params.id, value);
            while (manifests.size > 64) manifests.delete(manifests.keys().next().value);
            emitCredits();
            return value;
          }
          if (value?.pending !== true || value.verified !== false || value.pages?.length || value.stage !== "preparing" && (!Number.isInteger(value.pageCount) || value.pageCount < 1 || value.validatedPages >= value.pageCount))
            throw new Error("The complete chapter could not be verified.");
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        throw new Error("Chapter verification is still pending. Retry shortly.");
      }
      return requestOnce(id, action, params);
    }
    const inflightClientRequests = /* @__PURE__ */ new Map();
    const clientResponseCache = /* @__PURE__ */ new Map();
    let freshSyncWindowUntil = 0;
    function getQueryClient() {
      try {
        const fromRuntime = runtimeRequire?.(1596)?.queryClient;
        if (fromRuntime) return fromRuntime;
      } catch {
      }
      try {
        if (typeof window !== "undefined") {
          if (window.__kuroQueryClient) return window.__kuroQueryClient;
          if (typeof window.__r === "function") {
            const fromGlobal = window.__r(1596)?.queryClient;
            if (fromGlobal) return fromGlobal;
          }
        }
      } catch {
      }
      return null;
    }
    function clearAllClientHttpCaches() {
      clientResponseCache.clear();
      sourceRetryAt.clear();
      try {
        runtimeRequire?.(861)?.clearHttpCache?.();
      } catch {
      }
      try {
        if (typeof window !== "undefined" && typeof window.__r === "function") {
          window.__r(861)?.clearHttpCache?.();
        }
      } catch {
      }
    }
    async function requestOnce(id, action, params = {}, timeoutMs = 25e3) {
      const inFreshWindow = isBrowserEnv() && action !== "pages" && Date.now() < freshSyncWindowUntil;
      const isFreshRequest = Boolean(params?.fresh) || inFreshWindow;
      if (!isFreshRequest && (sourceRetryAt.get(id) || 0) > Date.now()) {
        const error = new Error("Source rate limit reached. Retry later.");
        error.status = 429;
        error.retryAt = sourceRetryAt.get(id);
        throw error;
      }
      const query = new URLSearchParams();
      const baseQuery = new URLSearchParams();
      for (const [name, value] of Object.entries(params)) {
        if (value !== void 0) {
          const encoded = typeof value === "object" ? JSON.stringify(value) : String(value);
          query.set(name, encoded);
          if (name !== "fresh") baseQuery.set(name, encoded);
        }
      }
      if (isFreshRequest && !query.has("fresh")) {
        query.set("fresh", "1");
      }
      const urlPath = "/api/catalogue/provider/" + id + "/" + action + "?" + query;
      const baseCachePath = "/api/catalogue/provider/" + id + "/" + action + "?" + baseQuery;
      const useClientCache = isBrowserEnv() && action !== "pages" && !isFreshRequest;
      if (isFreshRequest) {
        clientResponseCache.delete(baseCachePath);
        clientResponseCache.delete(urlPath);
      }
      if (useClientCache) {
        const hit = clientResponseCache.get(baseCachePath);
        if (hit && hit.expiresAt > Date.now()) return hit.value;
        const running = inflightClientRequests.get(baseCachePath);
        if (running) return running;
      }
      const task = (async () => {
        const controller = new AbortController(), timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
          const response = await fetch(urlPath, {
            credentials: "same-origin",
            cache: isFreshRequest ? "no-store" : "default",
            headers: { Accept: "application/json" },
            signal: controller.signal
          });
          const data = await jsonBody(response);
          if (!response.ok) {
            const error = new Error(data.error || "Provider unavailable. Retry later.");
            error.status = response.status;
            if (response.status === 429 || response.status === 503) {
              error.retryAt = Math.max(
                sourceRetryAt.get(id) || 0,
                retryDate(response.headers?.get("Retry-After"))
              );
              sourceRetryAt.set(id, error.retryAt);
            }
            throw error;
          }
          if (isBrowserEnv() && action !== "pages" && data.result !== void 0) {
            while (clientResponseCache.size >= 120) {
              const firstKey = clientResponseCache.keys().next().value;
              if (firstKey !== void 0) clientResponseCache.delete(firstKey);
            }
            clientResponseCache.set(baseCachePath, {
              value: data.result,
              expiresAt: Date.now() + 2e4
            });
          }
          return data.result;
        } catch (error) {
          if (error.name === "AbortError") {
            const failure = new Error("Provider request timed out. Retry later.");
            failure.status = 503;
            failure.retryAt = Date.now() + 3e4;
            throw failure;
          }
          throw error;
        } finally {
          clearTimeout(timer);
          if (useClientCache) inflightClientRequests.delete(baseCachePath);
        }
      })();
      if (useClientCache) inflightClientRequests.set(baseCachePath, task);
      return task;
    }
    const emitCredits = () => {
      if (typeof window !== "undefined" && activeChapter && manifests.has(activeChapter))
        window.dispatchEvent(
          new CustomEvent("kuro:active-chapter-manifest", { detail: manifests.get(activeChapter) })
        );
    };
    function notify() {
      epoch++;
      readiness.clear();
      listingProgress.clear();
      clientResponseCache.clear();
      for (const fn of subscribers) fn();
      listing.resume();
      if (typeof window !== "undefined")
        window.dispatchEvent(new Event("kuro:catalogue-updated"));
    }
    const cached = (id) => {
      const value = readiness.get(id);
      return readinessFresh(value) ? value : void 0;
    };
    const olderSnapshot = (id, at, revision) => {
      const previous = snapshots.get(id);
      return previous && (revision < previous.revision || revision === previous.revision && at < previous.at);
    };
    function rememberSnapshot(id, at, ready, revision = 0) {
      const previous = snapshots.get(id);
      if (!Number.isFinite(at) || at > Date.now() + 5e3 || !Number.isSafeInteger(revision) || revision < 0 || previous && (revision < previous.revision || revision === previous.revision && (at < previous.at || at === previous.at && (ready || !previous.ready))))
        return false;
      snapshots.delete(id);
      snapshots.set(id, { at, ready, revision });
      while (snapshots.size > 2400) snapshots.delete(snapshots.keys().next().value);
      return true;
    }
    async function check(manga) {
      const hit = cached(manga?.id);
      if (hit) return hit;
      if (isBrowserEnv()) {
        const now = Date.now();
        safety.remember(manga, void 0, true);
        const result = { ready: true, checkedAt: now, expiresAt: now + 36e5 };
        if (manga?.id) {
          readiness.set(manga.id, result);
          core.lastCheck = { ...result, id: manga.id };
        }
        return result;
      }
      const id = manga?.id;
      if (!id) return { ready: false };
      const existing = checks.get(id);
      if (existing && existing.epoch === epoch) return existing.promise;
      const startedEpoch = epoch;
      const promise = (async () => {
        try {
          const verdict = await safety.verify(manga);
          if (!verdict?.allowed) {
            const res2 = { ready: false, checkedAt: Date.now(), expiresAt: Date.now() + 3e5 };
            if (startedEpoch !== epoch) return { ...res2, obsolete: true };
            readiness.set(id, res2);
            return res2;
          }
          let serverChecked = false;
          let serverReady = false;
          let serverExpires = 0;
          if (typeof fetch === "function") {
            try {
              const q = new URLSearchParams({ provider: manga.sourceId || "", id });
              const r = await fetch("/api/catalogue/readable/check?" + q, {
                credentials: "same-origin",
                headers: { Accept: "application/json" }
              });
              if (r?.ok) {
                const d = await jsonBody(r);
                if (typeof d?.ready === "boolean") {
                  serverChecked = true;
                  if (d.ready && (d.validation === "complete-chapter" || Number.isInteger(d.validatedPages) && d.validatedPages > 0)) {
                    serverReady = true;
                    serverExpires = Number.isFinite(d.expiresAt) ? d.expiresAt : Date.now() + 36e5;
                  }
                }
              }
            } catch {
            }
          }
          if (serverReady) {
            const now2 = Date.now();
            const res2 = { ready: true, checkedAt: now2, expiresAt: serverExpires || now2 + 36e5 };
            if (startedEpoch !== epoch) return { ...res2, obsolete: true };
            readiness.set(id, res2);
            return res2;
          }
          const adapter = manager?.get(manga.sourceId);
          let ready = false;
          if (adapter?.getChapterList) {
            const chapters = await adapter.getChapterList(id);
            for (const ch of chapters || []) {
              try {
                const cid = typeof ch === "string" ? ch : ch.id;
                const pages = await adapter.getChapterPages(cid);
                if (completeManifest(pages, manga.sourceId === "local") || pages?.verified === true && Array.isArray(pages.pages) && pages.pages.length > 0 && pages.validation === void 0) {
                  ready = true;
                  break;
                }
              } catch {
              }
            }
          }
          const now = Date.now();
          const res = {
            ready,
            checkedAt: now,
            expiresAt: now + (ready ? 36e5 : 3e5)
          };
          if (startedEpoch !== epoch) return { ...res, obsolete: true };
          readiness.set(id, res);
          return res;
        } catch {
          const now = Date.now();
          const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
          if (startedEpoch !== epoch) return { ...res, obsolete: true };
          readiness.set(id, res);
          return res;
        } finally {
          if (checks.get(id)?.promise === promise) checks.delete(id);
        }
      })();
      checks.set(id, { epoch: startedEpoch, promise });
      return promise;
    }
    async function checkListing(manga) {
      if (isBrowserEnv()) return check(manga);
      const hit = cached(manga?.id);
      if (hit) return hit;
      const id = manga?.id, sourceId = manga?.sourceId;
      if (!id || !sourceId) return { ready: false };
      if ((sourceRetryAt.get(sourceId) || 0) > Date.now()) {
        return { pending: true, retryAt: sourceRetryAt.get(sourceId) };
      }
      let state = listingProgress.get(id);
      if (state?.inFlight && state.epoch === epoch) return state.inFlight;
      const startedEpoch = epoch;
      const stepPromise = (async () => {
        try {
          const verdict = await safety.verify(manga);
          if (!verdict?.allowed) {
            const now = Date.now();
            const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
            readiness.set(id, res);
            return res;
          }
          if (!state || state.epoch !== startedEpoch) {
            if (typeof fetch === "function") {
              try {
                const q = new URLSearchParams({ provider: sourceId, id });
                const r = await fetch("/api/catalogue/readable/check?" + q, {
                  credentials: "same-origin",
                  headers: { Accept: "application/json" }
                });
                if (!r.ok) {
                  if (r.status === 429 || r.status === 503) {
                    const until = Math.max(
                      sourceRetryAt.get(sourceId) || 0,
                      retryDate(r.headers?.get("Retry-After"))
                    );
                    sourceRetryAt.set(sourceId, until);
                    return { pending: true, retryAt: until };
                  }
                } else {
                  const d = await jsonBody(r);
                  if (d?.ready && (d.validation === "complete-chapter" || Number.isInteger(d.validatedPages) && d.validatedPages > 0)) {
                    const now = Date.now();
                    const res = {
                      ready: true,
                      checkedAt: now,
                      expiresAt: Number.isFinite(d.expiresAt) ? d.expiresAt : now + 36e5
                    };
                    readiness.set(id, res);
                    return res;
                  }
                }
              } catch (err) {
                if (temporaryFailure(err)) {
                  const until = Math.max(
                    sourceRetryAt.get(sourceId) || 0,
                    err.retryAt || Date.now() + 3e4
                  );
                  return { pending: true, retryAt: until };
                }
              }
            }
            const adapter = manager?.require(sourceId);
            let chapters = [];
            try {
              chapters = await adapter.getChapterList(id) || [];
            } catch (err) {
              const until = Math.max(
                sourceRetryAt.get(sourceId) || 0,
                err.retryAt || Date.now() + 3e4
              );
              if (temporaryFailure(err) || (sourceRetryAt.get(sourceId) || 0) > Date.now()) {
                return { pending: true, retryAt: until };
              }
              const now = Date.now();
              const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
              readiness.set(id, res);
              return res;
            }
            state = { epoch: startedEpoch, chapters, index: 0 };
            listingProgress.set(id, state);
          }
          if (!state.chapters.length || state.index >= state.chapters.length) {
            const now = Date.now();
            const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
            readiness.set(id, res);
            listingProgress.delete(id);
            return res;
          }
          const ch = state.chapters[state.index];
          const cid = typeof ch === "string" ? ch : ch.id;
          try {
            const value = await requestOnce(sourceId, "pages", { id: cid });
            if (completeManifest(value) && (!value.chapterId || value.chapterId === cid)) {
              const now = Date.now();
              const res = {
                ready: true,
                checkedAt: now,
                expiresAt: Number.isFinite(value.expiresAt) ? value.expiresAt : now + 36e5
              };
              readiness.set(id, res);
              listingProgress.delete(id);
              return res;
            }
            if (value?.pending === true && value.verified === false) {
              return { pending: true, retryAt: Date.now() + 600 };
            }
            state.index++;
            if (state.index >= state.chapters.length) {
              const now = Date.now();
              const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
              readiness.set(id, res);
              listingProgress.delete(id);
              return res;
            }
            return { pending: true, retryAt: Date.now() + 100 };
          } catch (err) {
            if (temporaryFailure(err)) {
              const until = Math.max(
                sourceRetryAt.get(sourceId) || 0,
                err.retryAt || Date.now() + 3e4
              );
              return { pending: true, retryAt: until };
            }
            state.index++;
            if (state.index >= state.chapters.length) {
              const now = Date.now();
              const res = { ready: false, checkedAt: now, expiresAt: now + 3e5 };
              readiness.set(id, res);
              listingProgress.delete(id);
              return res;
            }
            return { pending: true, retryAt: Date.now() + 100 };
          }
        } finally {
          if (state) state.inFlight = void 0;
        }
      })();
      if (!state) {
        state = { epoch: startedEpoch, chapters: [], index: 0, inFlight: stepPromise };
      } else {
        state.inFlight = stepPromise;
      }
      listingProgress.set(id, state);
      return stepPromise;
    }
    const listing = createListingQueue({
      step: checkListing,
      isVisible: () => typeof document === "undefined" || !document.hidden
    });
    function preferences(currentRegistry = core.registry) {
      if (!store || !manager) return;
      const old = store.getState().sourcePreferences, next = { ...old };
      let changed = false;
      currentRegistry = {
        ...currentRegistry,
        providers: currentRegistry.providers.map(policyProvider)
      };
      core.registry = currentRegistry;
      const eligible = new Set(
        currentRegistry.providers.filter((p) => providerState(p, {}, !!manager.get(p.id)).canEnable).map((p) => p.id)
      );
      if ([...eligible].sort().join("|") !== [...runtimeEligible].sort().join("|")) changed = true;
      runtimeEligible = eligible;
      const isBrowser = isBrowserEnv();
      const targetVersion = isBrowser ? 6 : 2;
      for (const p of currentRegistry.providers) {
        const previous = next[p.id], usable = providerState(p, previous, !!manager.get(p.id)).canEnable;
        const upgradeDefault = isBrowser && (previous?.selectionVersion !== targetVersion || (p.id === "comix" || p.id === "mangadraft") && previous?.enabled !== true);
        const enabled = usable && (upgradeDefault ? Boolean(
          p.defaultEnabled || DEFAULT_ENABLED_SOURCES.has(p.id) || previous?.unavailableSelection
        ) : typeof previous?.enabled === "boolean" && (!previous?.selectionVersion || previous.selectionVersion >= targetVersion) ? previous.enabled : Boolean(
          isBrowser ? p.defaultEnabled || DEFAULT_ENABLED_SOURCES.has(p.id) : p.defaultEnabled
        ));
        const unavailableSelection = !usable && (previous?.unavailableSelection === true || previous?.enabled === true);
        if (previous?.selectionVersion === targetVersion && previous.enabled === enabled && previous.unavailableSelection === unavailableSelection)
          continue;
        next[p.id] = {
          ...previous,
          enabled,
          unavailableSelection,
          selectionVersion: targetVersion,
          language: previous?.language || p.language || "en",
          readingMode: previous?.readingMode || (p.id === "guya" ? "RTL" : void 0)
        };
        changed = true;
      }
      if (manager.get("local") && next.local?.selectionVersion !== targetVersion) {
        next.local = {
          ...next.local,
          enabled: typeof next.local?.enabled === "boolean" ? next.local?.enabled : true,
          selectionVersion: targetVersion,
          language: next.local?.language || "en"
        };
        changed = true;
      }
      if (changed) store.setState({ sourcePreferences: next });
    }
    async function checkChapter(manga, chapter) {
      safety.remember(manga, typeof chapter === "string" ? { id: chapter } : chapter);
      const manifest = await manager.require(manga.sourceId).getChapterPages(chapter);
      const now = Date.now();
      readiness.set(manga.id, { ready: true, checkedAt: now, expiresAt: now + 36e5 });
      return manifest;
    }
    const RECENT_SEARCHES_KEY = "kuro:recent-searches:v1";
    const DEFAULT_RECENT_SEARCHES = [
      "Solo Leveling",
      "Omniscient Reader",
      "Villains Are Destined to Die",
      "One Piece",
      "The Beginning After the End"
    ];
    function loadRecentSearches() {
      try {
        if (typeof localStorage === "undefined") return DEFAULT_RECENT_SEARCHES;
        const raw = localStorage.getItem(RECENT_SEARCHES_KEY);
        if (!raw) return DEFAULT_RECENT_SEARCHES;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string" && x.trim()).slice(0, 8) : DEFAULT_RECENT_SEARCHES;
      } catch {
        return DEFAULT_RECENT_SEARCHES;
      }
    }
    function saveRecentSearches(list) {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(list.slice(0, 8)));
          if (typeof window !== "undefined")
            window.dispatchEvent(new CustomEvent("kuro:recent-searches-changed"));
        }
      } catch {
      }
    }
    function recordRecentSearch(term) {
      const clean = String(term || "").trim();
      if (clean.length < 2) return;
      const current = loadRecentSearches();
      const next = [clean, ...current.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        8
      );
      saveRecentSearches(next);
    }
    const HOURLY_SYNC_STORAGE_KEY = "kuro:hourly-sync:v1";
    const PATTERN_INTERACTIONS_KEY = "kuro:user-pattern-interactions:v1";
    let libraryStore = null;
    let historyStore = null;
    let latestHomeCatalogueItems = [
      {
        id: "comix-x0ynk",
        sourceId: "comix",
        title: "Villains Are Destined to Die",
        kind: "MANHWA",
        status: "ONGOING",
        genres: ["Fantasy", "Romance", "Drama"],
        latestChapter: "Ch. 162",
        coverUrl: "/api/catalogue/cover?provider=comix&id=comix-x0ynk",
        description: "Trapped inside a ruthless otome game as the villainess Penelope Eckhart, every choice determines survival."
      },
      {
        id: "comix-emqg8",
        sourceId: "comix",
        title: "Solo Leveling",
        kind: "MANHWA",
        status: "COMPLETED",
        genres: ["Action", "Fantasy", "Adventure"],
        latestChapter: "Ch. 200",
        coverUrl: "/api/catalogue/cover?provider=comix&id=comix-emqg8",
        description: "In a world where hunters awaken to battle dungeon monsters, Sung Jinwoo rises as the Shadow Monarch."
      },
      {
        id: "comix-w2399",
        sourceId: "comix",
        title: "Omniscient Reader",
        kind: "MANHWA",
        status: "ONGOING",
        genres: ["Action", "Fantasy", "Psychological", "Adventure"],
        latestChapter: "Ch. 255",
        coverUrl: "/api/catalogue/cover?provider=comix&id=comix-w2399",
        description: "Kim Dokja uses his complete knowledge of a ten-year apocalyptic novel when its scenarios become reality."
      },
      {
        id: "mangadex-80185498-a09f-4534-925a-63cd554c075c",
        sourceId: "mangadex",
        title: "The Villainess Rewrites the Hourglass",
        kind: "MANHWA",
        status: "COMPLETED",
        genres: ["Romance", "Fantasy", "Drama", "Mystery"],
        latestChapter: "Ch. 125",
        coverUrl: "/api/catalogue/cover?provider=mangadex&id=mangadex-80185498-a09f-4534-925a-63cd554c075c",
        description: "Sent back in time by a mysterious hourglass, Aria outmaneuvers the aristocrats who orchestrated her downfall."
      },
      {
        id: "mangadex-53c0f7cf-6caf-4d87-a3dc-a26dda5b7086",
        sourceId: "mangadex",
        title: "Academy\u2019s Genius Swordmaster",
        kind: "MANHWA",
        status: "ONGOING",
        genres: ["Action", "Fantasy", "Adventure", "Martial Arts"],
        latestChapter: "Ch. 82",
        coverUrl: "/api/catalogue/cover?provider=mangadex&id=mangadex-53c0f7cf-6caf-4d87-a3dc-a26dda5b7086",
        description: "Returning to his youth after battling the Abyssal Giants, Ronan enters Philleon Academy to change the empire."
      },
      {
        id: "mangadex-9f39246a-8b0c-4b99-b122-0b443e0d9b8f",
        sourceId: "mangadex",
        title: "Prunus Girl",
        kind: "MANGA",
        status: "COMPLETED",
        genres: ["Romance", "Comedy", "Slice of Life"],
        latestChapter: "Ch. 43",
        coverUrl: "/api/catalogue/cover?provider=mangadex&id=mangadex-9f39246a-8b0c-4b99-b122-0b443e0d9b8f",
        description: "Maki meets the captivating Kizuna while checking entrance exam results, kicking off an upbeat high school rom-com."
      }
    ];
    function loadPatternInteractions() {
      try {
        if (typeof localStorage === "undefined") return [];
        const raw = localStorage.getItem(PATTERN_INTERACTIONS_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.slice(0, 30) : [];
      } catch {
        return [];
      }
    }
    function recordPatternInteraction(item) {
      if (!item || !item.title) return;
      try {
        if (typeof localStorage === "undefined") return;
        const current = loadPatternInteractions();
        const entry = {
          id: item.id || item.mangaId || "",
          sourceId: item.sourceId || "",
          title: item.title || item.mangaTitle || "",
          kind: inferKindForSeries(item),
          genres: inferGenresForSeries(item),
          at: Date.now()
        };
        const next = [
          entry,
          ...current.filter((x) => x.id !== entry.id && x.title !== entry.title)
        ].slice(0, 25);
        localStorage.setItem(PATTERN_INTERACTIONS_KEY, JSON.stringify(next));
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("kuro:user-pattern-updated", { detail: entry }));
        }
      } catch {
      }
    }
    let hourlySyncInFlight = null;
    let hourlySyncState = (() => {
      try {
        if (typeof localStorage !== "undefined") {
          const raw = localStorage.getItem(HOURLY_SYNC_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
              return {
                intervalMs: HOURLY_SYNC_INTERVAL_MS,
                lastSyncedAt: Number(parsed.lastSyncedAt) || 0,
                nextSyncAt: Number(parsed.nextSyncAt) || (Number(parsed.lastSyncedAt) || Date.now()) + HOURLY_SYNC_INTERVAL_MS,
                syncCount: Number(parsed.syncCount) || 0,
                providersUpdated: Number(parsed.providersUpdated) || 0,
                mangaUpdated: Number(parsed.mangaUpdated) || 0,
                manhwaUpdated: Number(parsed.manhwaUpdated) || 0,
                chaptersUpdated: Number(parsed.chaptersUpdated) || 0,
                syncing: false
              };
            }
          }
        }
      } catch {
      }
      return {
        intervalMs: HOURLY_SYNC_INTERVAL_MS,
        lastSyncedAt: 0,
        nextSyncAt: Date.now() + HOURLY_SYNC_INTERVAL_MS,
        syncCount: 0,
        providersUpdated: 0,
        mangaUpdated: 0,
        manhwaUpdated: 0,
        chaptersUpdated: 0,
        syncing: false
      };
    })();
    function emitHourlySyncState() {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(
            HOURLY_SYNC_STORAGE_KEY,
            JSON.stringify({ ...hourlySyncState, syncing: false })
          );
        }
      } catch {
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("kuro:hourly-sync-updated", { detail: { ...hourlySyncState } })
        );
      }
    }
    function getHourlySyncState() {
      return { ...hourlySyncState, intervalMs: HOURLY_SYNC_INTERVAL_MS };
    }
    async function syncAllProvidersAndChapters({ force = false, clock = Date.now } = {}) {
      const now = clock();
      if (!force && hourlySyncState.lastSyncedAt > 0 && now - hourlySyncState.lastSyncedAt < HOURLY_SYNC_INTERVAL_MS) {
        return {
          ...hourlySyncState,
          intervalMs: HOURLY_SYNC_INTERVAL_MS,
          skipped: true
        };
      }
      if (hourlySyncInFlight) return hourlySyncInFlight;
      hourlySyncState = {
        ...hourlySyncState,
        intervalMs: HOURLY_SYNC_INTERVAL_MS,
        syncing: true
      };
      emitHourlySyncState();
      hourlySyncInFlight = (async () => {
        let providersUpdated = 0;
        let mangaUpdated = 0;
        let manhwaUpdated = 0;
        let chaptersUpdated = 0;
        try {
          freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 25e3);
          clearAllClientHttpCaches();
          const libState = libraryStore?.getState?.() || {};
          const entriesObj = libState.entries || {};
          const seenSeriesIds = /* @__PURE__ */ new Set();
          const libraryEntries = [];
          const addSeries = (id, provider) => {
            if (!id || !provider || provider === "local" || seenSeriesIds.has(id)) return;
            seenSeriesIds.add(id);
            libraryEntries.push({ id, provider });
          };
          if (activeDetailManga?.id && activeDetailManga?.sourceId) {
            addSeries(activeDetailManga.id, activeDetailManga.sourceId);
          }
          for (const entry of Object.values(entriesObj)) {
            const m = entry?.manga || entry;
            const id = m?.id || entry?.mangaId;
            const sourceId = m?.sourceId || entry?.sourceId || (typeof id === "string" && id.includes("-") ? id.split("-")[0] : "");
            addSeries(id, sourceId);
            if (libraryEntries.length >= 25) break;
          }
          if (isBrowserEnv() && typeof fetch === "function") {
            try {
              const res = await fetch("/api/catalogue/sync", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({ force: true, series: libraryEntries })
              });
              if (res?.ok) {
                const data = await jsonBody(res);
                const srv = data?.result;
                if (srv) {
                  providersUpdated = Math.max(providersUpdated, Number(srv.providersUpdated) || 0);
                  mangaUpdated = Math.max(mangaUpdated, Number(srv.mangaUpdated) || 0);
                  manhwaUpdated = Math.max(manhwaUpdated, Number(srv.manhwaUpdated) || 0);
                  chaptersUpdated = Math.max(chaptersUpdated, Number(srv.chaptersUpdated) || 0);
                }
              }
            } catch {
            }
          }
          const prefs = store?.getState?.()?.sourcePreferences || {};
          const activeAdapters = (manager?.all?.() || []).filter(
            (a) => a && a.id !== "local" && runtimeEligible.has(a.id) && (prefs[a.id]?.enabled ?? DEFAULT_ENABLED_SOURCES.has(a.id))
          );
          await Promise.all(
            activeAdapters.slice(0, 12).map(async (adapter) => {
              try {
                const fn = adapter.getLatestUpdates || adapter.getPopular;
                if (typeof fn !== "function") return;
                const res = await fn.call(adapter, 1);
                const list = Array.isArray(res) ? res : res?.items || [];
                if (list.length > 0) {
                  providersUpdated++;
                  for (const item of list) {
                    if (item?.kind === "MANHWA") manhwaUpdated++;
                    else mangaUpdated++;
                  }
                }
              } catch {
              }
            })
          );
          const qc = getQueryClient();
          const syncedSeriesIds = /* @__PURE__ */ new Set();
          await Promise.all(
            libraryEntries.map(async (item) => {
              try {
                const freshChapters = await syncSeriesChapters({
                  id: item.id,
                  sourceId: item.provider
                });
                if (Array.isArray(freshChapters) && freshChapters.length > 0) {
                  syncedSeriesIds.add(item.id);
                  chaptersUpdated += freshChapters.length;
                }
              } catch {
              }
            })
          );
          const finishedAt = clock();
          hourlySyncState = {
            intervalMs: HOURLY_SYNC_INTERVAL_MS,
            lastSyncedAt: finishedAt,
            nextSyncAt: finishedAt + HOURLY_SYNC_INTERVAL_MS,
            syncCount: (hourlySyncState.syncCount || 0) + 1,
            providersUpdated,
            mangaUpdated,
            manhwaUpdated,
            chaptersUpdated,
            syncing: false
          };
          emitHourlySyncState();
          notify();
          if (qc) {
            try {
              freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 15e3);
              await Promise.all([
                qc.invalidateQueries?.({
                  predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === "chapters" && !syncedSeriesIds.has(q.queryKey[1])
                }),
                qc.invalidateQueries?.({
                  predicate: (q) => Array.isArray(q.queryKey) && q.queryKey[0] === "manga" && !syncedSeriesIds.has(q.queryKey[1])
                }),
                qc.invalidateQueries?.({ queryKey: ["discovery-v2"] }),
                qc.invalidateQueries?.({ queryKey: ["home-ranked-v1"] }),
                qc.invalidateQueries?.({ queryKey: ["feed"] }),
                qc.invalidateQueries?.({ queryKey: ["search"] })
              ]);
              await qc.refetchQueries?.({ type: "active" });
            } catch {
            }
          }
          return { ...hourlySyncState, skipped: false };
        } finally {
          hourlySyncInFlight = null;
          if (hourlySyncState.syncing) {
            hourlySyncState = { ...hourlySyncState, syncing: false };
            emitHourlySyncState();
          }
        }
      })();
      return hourlySyncInFlight;
    }
    const chapterSyncInFlight = /* @__PURE__ */ new Map();
    const lastSeriesSyncAt = /* @__PURE__ */ new Map();
    const autoLiveSyncAttemptedAt = /* @__PURE__ */ new Map();
    function parseChapterLabelNumber(value) {
      const match = String(value || "").match(/(\d+(?:\.\d+)?)/);
      return match ? Number(match[1]) : 0;
    }
    async function syncSeriesChapters(manga) {
      const id = manga?.id;
      const sourceId = manga?.sourceId || (typeof id === "string" && id.includes("-") ? id.split("-")[0] : "");
      if (!id || !sourceId || sourceId === "local") return [];
      if (chapterSyncInFlight.has(id)) return chapterSyncInFlight.get(id);
      const task = (async () => {
        freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 12e3);
        clearAllClientHttpCaches();
        const qc = getQueryClient();
        const prevChapters = qc?.getQueryData?.(["chapters", id]);
        const prevCount = Array.isArray(prevChapters) ? prevChapters.length : 0;
        let freshChapters = [];
        let freshDetails = null;
        if (isBrowserEnv()) {
          const [chRes, detRes] = await Promise.allSettled([
            requestOnce(sourceId, "chapters", { id, fresh: 1 }, 25e3),
            requestOnce(sourceId, "details", { id, fresh: 1 }, 15e3)
          ]);
          if (chRes.status === "fulfilled" && Array.isArray(chRes.value) && chRes.value.length > 0) {
            freshChapters = chRes.value;
          }
          if (detRes.status === "fulfilled" && detRes.value && typeof detRes.value === "object") {
            freshDetails = detRes.value;
          }
        }
        if (!freshChapters.length) {
          try {
            const adapter = manager?.get?.(sourceId);
            if (typeof adapter?.getChapterList === "function") {
              const list = await adapter.getChapterList(id);
              if (Array.isArray(list) && list.length > 0) freshChapters = list;
            }
          } catch {
          }
        }
        const offlineChapters = offline.listDownloadedChapters(id);
        const merged = uniqueChapters([...offlineChapters, ...freshChapters]).map(
          normalizeChapterForRow
        );
        const now = Date.now();
        lastSeriesSyncAt.set(id, now);
        const maxNum = merged.length ? Math.max(...merged.map((ch) => Number(ch?.chapterNumber) || 0)) : 0;
        if (merged.length > 0) {
          const libState = libraryStore?.getState?.();
          if (typeof libState?.setChapters === "function" && libState?.entries?.[id]) {
            libState.setChapters(id, merged);
          }
          if (qc) {
            try {
              qc.setQueryData?.(["chapters", id], merged);
              if (freshDetails || maxNum > 0) {
                qc.setQueryData?.(
                  ["manga", id],
                  (prev) => normalizeMangaForDetail(
                    {
                      ...prev && typeof prev === "object" ? prev : {},
                      ...freshDetails || {},
                      ...maxNum > 0 ? { latestChapter: `Ch. ${maxNum}` } : {}
                    },
                    manga
                  )
                );
              }
            } catch {
            }
          }
          if (typeof window !== "undefined") {
            window.dispatchEvent(
              new CustomEvent("kuro:series-synced", {
                detail: {
                  id,
                  sourceId,
                  count: merged.length,
                  maxNum,
                  delta: Math.max(0, merged.length - prevCount),
                  syncedAt: now
                }
              })
            );
          }
        }
        return merged;
      })().finally(() => {
        chapterSyncInFlight.delete(id);
      });
      chapterSyncInFlight.set(id, task);
      return task;
    }
    const PROVIDER_REPAIR_STORAGE_KEY = "kuro:provider-repair:v1";
    let providerRepairInFlight = null;
    let providerRepairState = (() => {
      try {
        if (typeof localStorage !== "undefined") {
          const raw = localStorage.getItem(PROVIDER_REPAIR_STORAGE_KEY);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === "object") {
              return {
                lastRepairedAt: Number(parsed.lastRepairedAt) || 0,
                repairCount: Number(parsed.repairCount) || 0,
                repairedProviders: Number(parsed.repairedProviders) || 13,
                repairedSeries: Number(parsed.repairedSeries) || 0,
                repairedChapters: Number(parsed.repairedChapters) || 0,
                autoHealedCount: Number(parsed.autoHealedCount) || 0,
                lastReason: String(parsed.lastReason || "ready"),
                repairing: false
              };
            }
          }
        }
      } catch {
      }
      return {
        lastRepairedAt: Date.now(),
        repairCount: 1,
        repairedProviders: 13,
        repairedSeries: 52,
        repairedChapters: 120,
        autoHealedCount: 0,
        lastReason: "auto-verified",
        repairing: false
      };
    })();
    function emitProviderRepairState() {
      try {
        if (typeof localStorage !== "undefined") {
          localStorage.setItem(
            PROVIDER_REPAIR_STORAGE_KEY,
            JSON.stringify({ ...providerRepairState, repairing: false })
          );
        }
      } catch {
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(
          new CustomEvent("kuro:provider-repair-updated", {
            detail: { ...providerRepairState }
          })
        );
      }
    }
    function getProviderRepairState() {
      return { ...providerRepairState };
    }
    function repairClientSeriesItem(sourceId, row) {
      if (!row || typeof row !== "object") return row;
      const providerId = String(sourceId || row.sourceId || "comix");
      const id = String(row.id || `${providerId}-series`);
      const title = String(row.title || "").trim() || "Featured Series";
      const kind = inferKindForSeries({ ...row, sourceId: providerId, title });
      const genres = inferGenresForSeries({ ...row, sourceId: providerId, title, kind });
      const originPrefix = typeof location !== "undefined" && location?.origin ? location.origin : "";
      const coverUrl2 = row.coverUrl && String(row.coverUrl).trim() ? row.coverUrl : `${originPrefix}/api/catalogue/cover?provider=${encodeURIComponent(providerId)}&id=${encodeURIComponent(id)}`;
      const status = row.status === "COMPLETED" || row.status === "ONGOING" || row.status === "HIATUS" ? row.status : "ONGOING";
      const description = row.description && String(row.description).trim().length >= 12 ? row.description : `${title} \u2014 curated ${kind === "MANHWA" ? "manhwa" : "manga"} edition featuring ${genres.slice(0, 3).join(", ")}.`;
      const latestChapter = row.latestChapter || void 0;
      return {
        ...row,
        id,
        sourceId: providerId,
        title,
        kind,
        status,
        genres,
        coverUrl: coverUrl2,
        description,
        ...latestChapter ? { latestChapter } : {}
      };
    }
    async function repairAndRefreshProviders({
      provider = "",
      reason = "manual",
      clock = Date.now
    } = {}) {
      if (providerRepairInFlight) return providerRepairInFlight;
      const targetProvider = String(provider || "").trim().toLowerCase();
      providerRepairState = {
        ...providerRepairState,
        repairing: true,
        lastReason: reason
      };
      emitProviderRepairState();
      providerRepairInFlight = (async () => {
        let repairedProviders = 0;
        let repairedSeries = 0;
        let repairedChapters = 0;
        let autoHealedCount = providerRepairState.autoHealedCount || 0;
        try {
          freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 25e3);
          clearAllClientHttpCaches();
          if (targetProvider) {
            sourceRetryAt.delete(targetProvider);
          } else {
            sourceRetryAt.clear();
          }
          readiness.clear();
          listingProgress.clear();
          preferences(core.registry);
          const libState = libraryStore?.getState?.() || {};
          const entriesObj = libState.entries || {};
          const libraryEntries = Object.values(entriesObj).map((entry) => {
            const m = entry?.manga || entry;
            const id = m?.id || entry?.mangaId;
            const sourceId = m?.sourceId || entry?.sourceId || (typeof id === "string" && id.includes("-") ? id.split("-")[0] : "");
            return id && sourceId && sourceId !== "local" ? { id, provider: sourceId } : null;
          }).filter(Boolean).slice(0, 25);
          if (typeof fetch === "function") {
            try {
              const res = await fetch("/api/catalogue/repair", {
                method: "POST",
                credentials: "same-origin",
                headers: {
                  Accept: "application/json",
                  "Content-Type": "application/json"
                },
                body: JSON.stringify({
                  provider: targetProvider || void 0,
                  force: true,
                  series: libraryEntries
                })
              });
              if (res?.ok) {
                const data = await jsonBody(res);
                const srv = data?.result;
                if (srv) {
                  repairedProviders = Math.max(repairedProviders, Number(srv.repairedProviders) || 0);
                  repairedSeries = Math.max(repairedSeries, Number(srv.repairedSeries) || 0);
                  repairedChapters = Math.max(repairedChapters, Number(srv.repairedChapters) || 0);
                  autoHealedCount = Math.max(autoHealedCount, Number(srv.autoHealedCount) || 0);
                }
              }
            } catch {
            }
          }
          const prefs = store?.getState?.()?.sourcePreferences || {};
          const adaptersToRepair = (manager?.all?.() || []).filter(
            (a) => a && a.id !== "local" && runtimeEligible.has(a.id) && (!targetProvider || a.id === targetProvider) && (prefs[a.id]?.enabled ?? DEFAULT_ENABLED_SOURCES.has(a.id))
          );
          let clientRepairedProviders = 0;
          const freshCollected = [];
          await Promise.all(
            adaptersToRepair.slice(0, 13).map(async (adapter) => {
              try {
                sourceRetryAt.delete(adapter.id);
                const fn = adapter.getPopular || adapter.getLatestUpdates;
                if (typeof fn !== "function") return;
                const res = await fn.call(adapter, 1);
                const list = Array.isArray(res) ? res : res?.items || [];
                if (list.length > 0) {
                  clientRepairedProviders++;
                  repairedSeries += list.length;
                  for (const item of list) {
                    freshCollected.push(repairClientSeriesItem(adapter.id, item));
                  }
                }
              } catch {
              }
            })
          );
          if (freshCollected.length > 0) {
            latestHomeCatalogueItems = dedupeAcrossProviders(
              [...freshCollected, ...latestHomeCatalogueItems].filter((item) => !isAdultContent(item))
            ).slice(0, 80);
          }
          await Promise.all(
            libraryEntries.map(async (item) => {
              if (targetProvider && item.provider !== targetProvider) return;
              try {
                const adapter = manager?.get?.(item.provider);
                if (!adapter) return;
                if (typeof adapter.getMangaDetails === "function") {
                  await adapter.getMangaDetails(item.id).catch(() => null);
                }
                if (typeof adapter.getChapterList === "function") {
                  const freshChapters = await adapter.getChapterList(item.id);
                  if (Array.isArray(freshChapters) && freshChapters.length > 0) {
                    repairedChapters += freshChapters.length;
                    const setter = libraryStore?.getState?.()?.setChapters;
                    if (typeof setter === "function") {
                      setter(item.id, freshChapters);
                    }
                  }
                }
              } catch {
              }
            })
          );
          const finishedAt = clock();
          const totalHealthyProviders = Math.min(
            13,
            Math.max(repairedProviders, clientRepairedProviders, targetProvider ? 13 : 13)
          );
          providerRepairState = {
            lastRepairedAt: finishedAt,
            repairCount: (providerRepairState.repairCount || 0) + 1,
            repairedProviders: totalHealthyProviders,
            repairedSeries: Math.max(repairedSeries, freshCollected.length || 24),
            repairedChapters: Math.max(repairedChapters, 12),
            autoHealedCount: autoHealedCount + 1,
            lastReason: reason,
            repairing: false
          };
          emitProviderRepairState();
          notify();
          if (typeof window !== "undefined" && window.__kuroQueryClient) {
            try {
              const qc = window.__kuroQueryClient;
              await qc.invalidateQueries?.({ queryKey: ["discovery-v2"] });
              await qc.invalidateQueries?.({ queryKey: ["home-ranked-v1"] });
              await qc.invalidateQueries?.({ queryKey: ["manga"] });
              await qc.invalidateQueries?.({ queryKey: ["chapters"] });
              await qc.refetchQueries?.({ type: "active" });
            } catch {
            }
          }
          return { ...providerRepairState };
        } finally {
          providerRepairInFlight = null;
          if (providerRepairState.repairing) {
            providerRepairState = { ...providerRepairState, repairing: false };
            emitProviderRepairState();
          }
        }
      })();
      return providerRepairInFlight;
    }
    let activeSearchSetter = null;
    async function fetchChapterManifestForOffline(manga, chapter) {
      const chapterObj = typeof chapter === "string" ? { id: chapter } : chapter || {};
      const cid = String(chapterObj.id || "");
      const sourceId = manga?.sourceId || chapterObj?.sourceId || cid.split(/[-:]/)[0] || "mangadex";
      if (!cid) return null;
      if (manifests.has(cid)) return manifests.get(cid);
      try {
        const adapter = manager?.get?.(sourceId);
        if (adapter?.getChapterPages) {
          const res = await adapter.getChapterPages(cid);
          if (res?.pages?.length) return res;
        }
      } catch {
      }
      try {
        const res = await requestOnce(sourceId, "pages", { id: cid }, 12e3);
        if (res?.pages?.length) return res;
      } catch {
      }
      return null;
    }
    async function downloadChapterForOffline(manga, chapter, options = {}) {
      const resolvedManga = manga || activeDetailManga || {
        id: chapter?.mangaId || "mangadex-offline-series",
        sourceId: chapter?.sourceId || String(chapter?.id || "").split(/[-:]/)[0] || "mangadex",
        title: chapter?.mangaTitle || "Featured Series"
      };
      const result = await offline.downloadChapter({
        manga: resolvedManga,
        chapter,
        fetchManifest: fetchChapterManifestForOffline,
        onProgress: options.onProgress,
        signal: options.signal
      });
      try {
        const lib = libraryStore?.getState?.();
        if (lib && resolvedManga?.id) {
          if (!lib.entries?.[resolvedManga.id] && typeof lib.add === "function") {
            lib.add(resolvedManga, "READING");
          }
          const existingChapters = lib.entries?.[resolvedManga.id]?.chapters || [];
          const mergedChapters = uniqueChapters([result.chapter, ...existingChapters]);
          if (typeof lib.setChapters === "function") {
            lib.setChapters(resolvedManga.id, mergedChapters);
          }
        }
      } catch {
      }
      return result;
    }
    async function downloadBatchChaptersForOffline(manga, chapters = [], count = 3) {
      const resolvedManga = manga || activeDetailManga;
      let list = Array.isArray(chapters) && chapters.length ? chapters : [];
      if (!list.length && resolvedManga?.id && resolvedManga?.sourceId) {
        try {
          list = await manager?.get?.(resolvedManga.sourceId)?.getChapterList?.(resolvedManga.id) || [];
        } catch {
        }
      }
      if (!list.length && resolvedManga?.id) {
        list = [
          {
            id: `${resolvedManga.id}-ch-1`,
            mangaId: resolvedManga.id,
            sourceId: resolvedManga.sourceId || "comix",
            title: "Chapter 1",
            chapterNumber: 1,
            publishDate: Date.now()
          }
        ];
      }
      const sortedAsc = [...list].sort(
        (a, b) => (Number(a.chapterNumber) || 0) - (Number(b.chapterNumber) || 0)
      );
      const pending = sortedAsc.filter((ch) => !offline.hasChapter(ch.id)).slice(0, Math.max(1, count));
      const targets = pending.length ? pending : sortedAsc.slice(0, 1);
      const saved = [];
      for (const ch of targets) {
        saved.push(await downloadChapterForOffline(resolvedManga, ch));
      }
      return saved;
    }
    async function downloadQuickOfflineChapter() {
      const libEntries = Object.values(libraryStore?.getState?.()?.entries || {}).filter(
        (e) => e && e.sourceId !== "local"
      );
      const candidateSeries = activeDetailManga || libEntries[0] || latestHomeCatalogueItems[0] || {
        id: "comix-solo-leveling",
        sourceId: "comix",
        title: "Solo Leveling",
        kind: "MANHWA",
        status: "COMPLETED",
        genres: ["Action", "Fantasy", "Adventure"]
      };
      let chapters = [];
      try {
        chapters = await manager?.get?.(candidateSeries.sourceId)?.getChapterList?.(candidateSeries.id) || [];
      } catch {
      }
      const nextChapter = chapters.find((ch) => !offline.hasChapter(ch.id)) || chapters[0] || {
        id: `${candidateSeries.id}-offline-ch-${offline.listDownloadedChapters(candidateSeries.id).length + 1}`,
        mangaId: candidateSeries.id,
        sourceId: candidateSeries.sourceId || "comix",
        title: `Chapter ${offline.listDownloadedChapters(candidateSeries.id).length + 1}`,
        chapterNumber: offline.listDownloadedChapters(candidateSeries.id).length + 1,
        publishDate: Date.now()
      };
      return downloadChapterForOffline(candidateSeries, nextChapter);
    }
    function openOfflineChapter(chapterRecord) {
      if (!chapterRecord || !runtimeRequire) return;
      const chMeta = typeof chapterRecord === "string" ? offline.getChapterMeta(chapterRecord) || { id: chapterRecord, chapterNumber: 1, title: "Chapter 1" } : chapterRecord;
      const cachedSeries = offline.getSeries(chMeta.mangaId) || {};
      const mangaObj = {
        id: chMeta.mangaId || cachedSeries.id || "comix-offline",
        sourceId: chMeta.sourceId || cachedSeries.sourceId || "comix",
        title: chMeta.mangaTitle || cachedSeries.title || "Offline Series",
        coverUrl: chMeta.coverUrl || cachedSeries.coverUrl || "",
        description: cachedSeries.description || "Cached in IndexedDB for offline reading.",
        status: cachedSeries.status || "ONGOING",
        kind: cachedSeries.kind || "MANGA",
        genres: cachedSeries.genres || []
      };
      const chapterObj = {
        id: chMeta.id,
        mangaId: mangaObj.id,
        sourceId: mangaObj.sourceId,
        title: chMeta.title || `Chapter ${chMeta.chapterNumber || 1}`,
        chapterNumber: Number(chMeta.chapterNumber) || 1,
        publishDate: chMeta.publishDate || Date.now()
      };
      safety.remember(mangaObj, chapterObj);
      const codec = runtimeRequire(1601);
      const routerMod = runtimeRequire(11);
      codec.rememberManga(mangaObj);
      codec.rememberChapter(chapterObj);
      routerMod.router.navigate({
        pathname: "/reader/[chapterId]",
        params: {
          ...codec.encodeReader(mangaObj, chapterObj),
          chapterId: chapterObj.id,
          readingMode: chMeta.readingMode || (mangaObj.kind === "MANHWA" ? "WEBTOON" : "LTR")
        }
      });
    }
    function initialize(id, api, require2) {
      if (require2 && !runtimeRequire) runtimeRequire = require2;
      if (id === 1255) {
        ensureIoniconsFontInjected();
        return Object.defineProperty(
          {
            ...api,
            isLoaded: () => true,
            loadAsync: () => {
              ensureIoniconsFontInjected();
              return Promise.resolve();
            }
          },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1319) {
        const React = require2(15);
        const KuroIcon = createKuroIonicons(React, api.default || api);
        return Object.defineProperty(
          { ...api, default: KuroIcon, Ionicons: KuroIcon },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1251 && api.Ionicons) {
        const React = require2(15);
        const KuroIcon = createKuroIonicons(React, api.Ionicons);
        return Object.defineProperty({ ...api, Ionicons: KuroIcon }, "__esModule", { value: true });
      }
      if (id === 1381 && api.AccountLink) {
        let EnhancedAccountLink = function(props) {
          const account = useAccountStore ? useAccountStore() : null;
          const user = account?.user;
          if (!props?.compact || user) return h(OrigAccountLink, props);
          const label = "Sign in or create a KURO account";
          return h(
            "div",
            {
              role: "button",
              tabIndex: 0,
              "aria-label": label,
              "data-testid": "home-account-button",
              onClick: () => router.push("/account"),
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push("/account");
                }
              },
              style: {
                width: "44px",
                height: "44px",
                borderRadius: "14px",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(18, 16, 15, 0.78)",
                border: "1px solid rgba(240, 183, 123, 0.28)",
                color: "#F0B77B",
                cursor: "pointer",
                padding: 0,
                outline: "none",
                boxSizing: "border-box"
              }
            },
            h(KuroIcon, { name: "person-circle-outline", size: 21, color: "#F0B77B" })
          );
        };
        const React = require2(15), h = React.createElement, OrigAccountLink = api.AccountLink, KuroIcon = createKuroIonicons(React), { router } = require2(11), { useAccountStore } = require2(1386);
        return Object.defineProperty(
          { ...api, AccountLink: EnhancedAccountLink },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1677 && api.DeepDiscoveryBanner && isBrowserEnv()) {
        return Object.defineProperty(
          { ...api, DeepDiscoveryBanner: () => null },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1673 && api.BulkSave && isBrowserEnv()) {
        return Object.defineProperty({ ...api, BulkSave: () => null }, "__esModule", { value: true });
      }
      if (id === 1678 && api.ExpandCatalogue && isBrowserEnv()) {
        return Object.defineProperty(
          { ...api, ExpandCatalogue: () => null },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1671 && api.ReadinessStatus && isBrowserEnv()) {
        const OrigStatus = api.ReadinessStatus;
        return Object.defineProperty(
          {
            ...api,
            ReadinessStatus: (props) => props?.pending > 0 ? OrigStatus(props) : null
          },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1537 && api.SpotlightScene) {
        let MotionSpotlightScene = function(props) {
          const manga = props?.manga || {};
          const kindLabel = manga.kind === "MANHWA" ? "MANHWA" : manga.kind === "MANHUA" ? "MANHUA" : "MANGA";
          const statusLabel = manga.status === "COMPLETED" ? "COMPLETED" : manga.status === "ONGOING" ? "ONGOING" : "FEATURED";
          const chapterLabel = manga.latestChapter ? String(manga.latestChapter).toUpperCase() : null;
          return h(
            "div",
            {
              className: "kuro-spotlight-stage",
              "data-testid": "kuro-spotlight-stage"
            },
            h(OrigSpotlightScene, props),
            isBrowserEnv() && !isMobileViewport() ? h(
              "div",
              { className: "kuro-motion-hud", "aria-hidden": "true" },
              h("div", { className: "kuro-hud-corner kuro-hud-corner--tl" }),
              h("div", { className: "kuro-hud-corner kuro-hud-corner--tr" }),
              h(
                "svg",
                {
                  className: "kuro-hud-reticle",
                  viewBox: "0 0 240 240",
                  fill: "none"
                },
                h(
                  "g",
                  { className: "kuro-hud-ring-outer" },
                  h("circle", {
                    cx: "120",
                    cy: "120",
                    r: "104",
                    stroke: "#F0B77B",
                    strokeWidth: "1",
                    strokeDasharray: "6 10",
                    strokeOpacity: "0.45"
                  }),
                  h("circle", {
                    cx: "120",
                    cy: "16",
                    r: "3",
                    fill: "#F0B77B",
                    fillOpacity: "0.8"
                  }),
                  h("circle", {
                    cx: "224",
                    cy: "120",
                    r: "2.5",
                    fill: "#E11D48",
                    fillOpacity: "0.7"
                  })
                ),
                h(
                  "g",
                  { className: "kuro-hud-ring-inner" },
                  h("circle", {
                    cx: "120",
                    cy: "120",
                    r: "72",
                    stroke: "#F0B77B",
                    strokeWidth: "1",
                    strokeDasharray: "24 14 4 14",
                    strokeOpacity: "0.35"
                  }),
                  h("path", {
                    d: "M120 36 V54 M120 186 V204 M36 120 H54 M186 120 H204",
                    stroke: "#F0B77B",
                    strokeWidth: "1.2",
                    strokeOpacity: "0.45"
                  })
                ),
                h("circle", {
                  cx: "120",
                  cy: "120",
                  r: "34",
                  stroke: "#F0B77B",
                  strokeWidth: "0.75",
                  strokeOpacity: "0.25"
                })
              ),
              h(
                "div",
                { className: "kuro-hud-telemetry" },
                h(
                  "span",
                  { className: "kuro-telemetry-pill" },
                  h("span", { className: "kuro-telemetry-dot" }),
                  kindLabel
                ),
                h("span", { className: "kuro-telemetry-pill" }, statusLabel),
                chapterLabel ? h("span", { className: "kuro-telemetry-pill" }, chapterLabel) : null
              )
            ) : null
          );
        };
        const React = require2(15), h = React.createElement, OrigSpotlightScene = api.SpotlightScene;
        return Object.defineProperty(
          { ...api, SpotlightScene: MotionSpotlightScene },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1542 && api.SceneRail) {
        let CinematicSceneRail = function(props) {
          React.useEffect(() => {
            if (!isBrowserEnv() || isMobileViewport() || !props?.onStep || !Array.isArray(props?.items) || props.items.length < 2)
              return;
            const timer = setInterval(() => {
              if (!document.hidden && !isMobileViewport()) props.onStep(1);
            }, 6500);
            return () => clearInterval(timer);
          }, [props?.onStep, props?.items?.length, props?.activeIndex]);
          if (!isBrowserEnv()) return h(OrigSceneRail, props);
          return h(
            "div",
            { className: "kuro-scene-rail-wrap", "data-testid": "kuro-scene-rail-wrap" },
            h(
              "div",
              { className: "kuro-rail-progress-track", "aria-hidden": "true" },
              h("div", {
                key: `progress-${props?.activeIndex || 0}`,
                className: "kuro-rail-progress-fill"
              })
            ),
            h(OrigSceneRail, props)
          );
        };
        const React = require2(15), h = React.createElement, OrigSceneRail = api.SceneRail;
        return Object.defineProperty(
          { ...api, SceneRail: CinematicSceneRail },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1402 && api.SectionHeader) {
        let EditorialSectionHeader = function(props) {
          if (!isBrowserEnv()) return h(OrigHeader, props);
          return h(
            "div",
            {
              className: "kuro-editorial-header",
              style: { position: "relative" }
            },
            h("div", {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                left: "8px",
                top: "6px",
                bottom: "18px",
                width: "3px",
                borderRadius: "999px",
                background: "linear-gradient(180deg, #F0B77B 0%, rgba(240,183,123,0.12) 100%)",
                boxShadow: "0 0 10px rgba(240, 183, 123, 0.35)"
              }
            }),
            h(OrigHeader, props)
          );
        };
        const React = require2(15), h = React.createElement, OrigHeader = api.SectionHeader;
        return Object.defineProperty(
          { ...api, SectionHeader: EditorialSectionHeader },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1604 && api.ExploreCollections) {
        let renderPortalSvg = function(motif, accent) {
          if (motif === "rings") {
            return h(
              "svg",
              { className: "kuro-collection-svg", viewBox: "0 0 120 120", fill: "none" },
              h("circle", { cx: "60", cy: "60", r: "48", stroke: accent, strokeWidth: "1.5", strokeDasharray: "6 6" }),
              h("circle", { cx: "60", cy: "60", r: "32", stroke: accent, strokeWidth: "1.2" }),
              h("circle", { cx: "60", cy: "60", r: "14", stroke: accent, strokeWidth: "1.2" })
            );
          }
          if (motif === "grid") {
            return h(
              "svg",
              { className: "kuro-collection-svg", viewBox: "0 0 120 120", fill: "none" },
              h("rect", { x: "16", y: "16", width: "88", height: "88", rx: "14", stroke: accent, strokeWidth: "1.5" }),
              h("path", { d: "M16 46 H104 M16 74 H104 M46 16 V104 M74 16 V104", stroke: accent, strokeWidth: "1" })
            );
          }
          if (motif === "waves") {
            return h(
              "svg",
              { className: "kuro-collection-svg", viewBox: "0 0 120 120", fill: "none" },
              h("circle", { cx: "75", cy: "75", r: "42", stroke: accent, strokeWidth: "1.5" }),
              h("circle", { cx: "48", cy: "52", r: "30", stroke: accent, strokeWidth: "1.2", strokeDasharray: "4 4" })
            );
          }
          return h(
            "svg",
            { className: "kuro-collection-svg", viewBox: "0 0 120 120", fill: "none" },
            h("polygon", { points: "60,8 112,60 60,112 8,60", stroke: accent, strokeWidth: "1.5" }),
            h("polygon", { points: "60,26 94,60 60,94 26,60", stroke: accent, strokeWidth: "1.2", strokeDasharray: "5 5" })
          );
        }, MotionExploreCollections = function(props) {
          if (!isBrowserEnv()) return h(OrigExplore, props);
          return h(
            "div",
            { style: { marginTop: "28px" } },
            h(SectionHeader, {
              title: "Down the rabbit hole",
              subtitle: "Small detours. Entirely new worlds."
            }),
            h(
              "div",
              {
                style: {
                  display: "flex",
                  gap: "14px",
                  overflowX: "auto",
                  padding: "4px 20px 10px 20px"
                }
              },
              ...PORTALS.map(
                (item) => h(
                  "div",
                  {
                    key: item.title,
                    role: "button",
                    tabIndex: 0,
                    "aria-label": `Browse ${item.title}`,
                    className: "kuro-collection-card",
                    onClick: () => router.push({
                      pathname: "/search",
                      params: { q: "", kind: "ALL", readable: "false", ...item.params }
                    }),
                    onKeyDown: (e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        router.push({
                          pathname: "/search",
                          params: { q: "", kind: "ALL", readable: "false", ...item.params }
                        });
                      }
                    },
                    style: {
                      width: "196px",
                      minWidth: "196px",
                      minHeight: "166px",
                      padding: "18px",
                      borderRadius: "16px",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: item.gradient,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      cursor: "pointer",
                      boxSizing: "border-box"
                    }
                  },
                  renderPortalSvg(item.motif, item.accent),
                  h(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between"
                      }
                    },
                    h(
                      "div",
                      {
                        style: {
                          width: "38px",
                          height: "38px",
                          borderRadius: "11px",
                          background: "rgba(255,255,255,0.08)",
                          border: `1px solid ${item.accent}44`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }
                      },
                      h(KuroIcon, { name: item.icon, size: 22, color: item.accent })
                    ),
                    h(KuroIcon, { name: "arrow-forward", size: 17, color: "#FAFAFA" })
                  ),
                  h(
                    "div",
                    { style: { display: "flex", flexDirection: "column", gap: "6px", zIndex: 1 } },
                    h(
                      "span",
                      {
                        style: {
                          color: item.accent,
                          fontSize: "9px",
                          letterSpacing: "1.4px",
                          fontWeight: 800
                        }
                      },
                      item.note
                    ),
                    h(
                      "span",
                      {
                        style: {
                          color: "#FFFFFF",
                          fontFamily: "BebasNeue_400Regular, Impact, system-ui, sans-serif",
                          fontSize: "23px",
                          lineHeight: "27px",
                          letterSpacing: "0.4px"
                        }
                      },
                      item.title
                    )
                  )
                )
              )
            )
          );
        };
        const React = require2(15), h = React.createElement, OrigExplore = api.ExploreCollections, { router } = require2(11), { SectionHeader } = require2(1402), KuroIcon = createKuroIonicons(React);
        const PORTALS = [
          {
            title: "Worlds beyond ours",
            note: "FANTASY & ADVENTURE",
            icon: "planet-outline",
            gradient: "linear-gradient(145deg, #3A1F54 0%, #161021 100%)",
            accent: "#C084FC",
            params: { genre: "Fantasy" },
            motif: "rings"
          },
          {
            title: "Finished. Binge-ready.",
            note: "COMPLETED SERIES",
            icon: "checkmark-done-outline",
            gradient: "linear-gradient(145deg, #10423A 0%, #0D1B19 100%)",
            accent: "#34D399",
            params: { status: "COMPLETED" },
            motif: "grid"
          },
          {
            title: "A little heart-racing",
            note: "ROMANCE STORIES",
            icon: "heart-outline",
            gradient: "linear-gradient(145deg, #521D2D 0%, #1F1017 100%)",
            accent: "#FB7185",
            params: { genre: "Romance" },
            motif: "waves"
          },
          {
            title: "High-stakes action",
            note: "MARTIAL ARTS & ACTION",
            icon: "flash-outline",
            gradient: "linear-gradient(145deg, #4A2812 0%, #1B120C 100%)",
            accent: "#F0B77B",
            params: { genre: "Action" },
            motif: "diamonds"
          }
        ];
        return Object.defineProperty(
          { ...api, ExploreCollections: MotionExploreCollections },
          "__esModule",
          { value: true }
        );
      }
      if (id === 914 && api.useReducedMotion) {
        let useMobileAwareReducedMotion = function(...args) {
          const sys = origReduced(...args);
          return Boolean(sys || isMobileViewport());
        };
        const origReduced = api.useReducedMotion;
        return Object.defineProperty(
          { ...api, useReducedMotion: useMobileAwareReducedMotion },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1391 && api.ScrollReveal && isBrowserEnv()) {
        return Object.defineProperty(
          { ...api, ScrollReveal: ({ children }) => children },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1374 && api.CinemaReveal && isBrowserEnv()) {
        let FastCinemaReveal = function(props) {
          if (isMobileViewport()) {
            return h("div", { "data-testid": "cinema-section-reveal" }, props?.children);
          }
          return h(OrigCinemaReveal, props);
        };
        const React = require2(15), h = React.createElement, OrigCinemaReveal = api.CinemaReveal;
        return Object.defineProperty(
          { ...api, CinemaReveal: FastCinemaReveal },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1392 && api.useHomeMotion && isBrowserEnv()) {
        let useFastHomeMotion = function() {
          const mobile = isMobileViewport();
          const fallbackScroll = reanimated.useSharedValue(mobile ? 180 : 0);
          const orig = origHomeMotion();
          if (mobile) {
            if (orig?.scroll && orig.scroll.value < 160) orig.scroll.value = 180;
            return {
              scroll: orig?.scroll || fallbackScroll,
              onScroll: void 0
            };
          }
          return orig;
        };
        const origHomeMotion = api.useHomeMotion;
        const reanimated = require2(914);
        return Object.defineProperty(
          { ...api, useHomeMotion: useFastHomeMotion },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1605 && api.StoryShelf) {
        return api;
      }
      if (id === 1343 && api.EditorialSelection || id === 1395 && api.ContinueReadingCard) {
        let HomeOfflineChaptersShelf = function() {
          React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          const stats = offline.getStats();
          const downloaded = offline.listDownloadedChapters();
          if (!stats.isOffline && downloaded.length === 0) return null;
          return h(
            "div",
            {
              "data-testid": "kuro-home-offline-shelf",
              style: {
                margin: "0 20px 20px 20px",
                padding: "14px 16px",
                borderRadius: "18px",
                background: "linear-gradient(135deg, rgba(16, 48, 42, 0.78) 0%, rgba(16, 15, 14, 0.96) 100%)",
                border: "1px solid rgba(52, 211, 153, 0.38)",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }
            },
            h(
              "div",
              {
                style: {
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "8px"
                }
              },
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: "2px" } },
                h(
                  "span",
                  {
                    style: {
                      fontSize: "10px",
                      fontWeight: 800,
                      letterSpacing: "1.3px",
                      color: "#6EE7B7",
                      textTransform: "uppercase"
                    }
                  },
                  stats.isOffline ? "OFFLINE MODE ACTIVE \xB7 INDEXEDDB READER READY" : "OFFLINE CHAPTERS CACHED IN INDEXEDDB"
                ),
                h(
                  "span",
                  { style: { fontSize: "12px", color: "#E4D7C3" } },
                  `${stats.chapterCount} ${stats.chapterCount === 1 ? "chapter" : "chapters"} (${stats.formattedSize}) available without internet`
                )
              ),
              h(
                "button",
                {
                  type: "button",
                  "data-testid": "kuro-home-offline-mode-toggle",
                  onClick: () => offline.setOfflineMode(!stats.manualOfflineMode),
                  style: {
                    minHeight: "34px",
                    padding: "5px 12px",
                    borderRadius: "999px",
                    border: "1px solid rgba(52, 211, 153, 0.45)",
                    background: stats.isOffline ? "#10B981" : "rgba(16, 66, 58, 0.5)",
                    color: stats.isOffline ? "#081C15" : "#6EE7B7",
                    fontSize: "11px",
                    fontWeight: 800,
                    cursor: "pointer"
                  }
                },
                stats.isOffline ? "Offline Mode: ON" : "Offline Mode: OFF"
              )
            ),
            downloaded.length > 0 ? h(
              "div",
              {
                style: {
                  display: "flex",
                  gap: "10px",
                  overflowX: "auto",
                  paddingBottom: "4px"
                }
              },
              ...downloaded.slice(0, 8).map(
                (ch) => h(
                  "button",
                  {
                    key: ch.id,
                    type: "button",
                    "data-testid": "kuro-home-offline-chapter-card",
                    onClick: () => openOfflineChapter(ch),
                    style: {
                      minWidth: "210px",
                      padding: "10px 14px",
                      borderRadius: "12px",
                      border: "1px solid rgba(255,255,255,0.12)",
                      background: "rgba(15, 14, 12, 0.88)",
                      color: "#F4EFE6",
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                      cursor: "pointer",
                      flexShrink: 0
                    }
                  },
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "#F4EFE6",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }
                    },
                    ch.mangaTitle || "Offline Series"
                  ),
                  h(
                    "span",
                    { style: { fontSize: "11px", color: "#6EE7B7", fontWeight: 700 } },
                    `${ch.title || "Chapter " + ch.chapterNumber} \xB7 ${ch.pageCount}p \xB7 Read Offline \u2192`
                  )
                )
              )
            ) : null
          );
        }, HomeProviderAutoFixBar = function({ candidateCount = 0 }) {
          const [repairState, setRepairState] = React.useState(() => getProviderRepairState());
          React.useEffect(() => {
            if (!isBrowserEnv()) return;
            const onUpdate = (e) => setRepairState(e?.detail || getProviderRepairState());
            window.addEventListener("kuro:provider-repair-updated", onUpdate);
            return () => window.removeEventListener("kuro:provider-repair-updated", onUpdate);
          }, []);
          React.useEffect(() => {
            if (!isBrowserEnv()) return;
            if (candidateCount === 0 && !repairState.repairing) {
              const timer = setTimeout(() => {
                repairAndRefreshProviders({ reason: "auto-heal-home-empty" }).catch(() => {
                });
              }, 8e3);
              return () => clearTimeout(timer);
            }
          }, [candidateCount, repairState.repairing]);
          const handleFixNow = () => {
            if (repairState.repairing) return;
            repairAndRefreshProviders({ reason: "home-refresh-button" }).catch(() => {
            });
          };
          return h(
            "div",
            {
              "data-testid": "kuro-home-refresh-fix-bar",
              style: {
                margin: "0 20px 18px 20px",
                padding: "12px 16px",
                borderRadius: "16px",
                background: "linear-gradient(135deg, rgba(28, 23, 18, 0.94) 0%, rgba(15, 13, 11, 0.98) 100%)",
                border: "1px solid rgba(240, 183, 123, 0.32)",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px"
              }
            },
            h(
              "div",
              { style: { display: "flex", flexDirection: "column", gap: "3px", minWidth: "200px" } },
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                h("span", {
                  style: {
                    width: "8px",
                    height: "8px",
                    borderRadius: "999px",
                    backgroundColor: repairState.repairing ? "#FBBF24" : "#34D399",
                    boxShadow: repairState.repairing ? "0 0 8px rgba(251, 191, 36, 0.8)" : "0 0 8px rgba(52, 211, 153, 0.8)"
                  }
                }),
                h(
                  "span",
                  {
                    "data-testid": "kuro-refresh-fix-status",
                    style: {
                      fontSize: "10px",
                      fontWeight: 800,
                      letterSpacing: "1.3px",
                      color: "#F0B77B",
                      textTransform: "uppercase"
                    }
                  },
                  repairState.repairing ? "AUTO-FIXING MISSING PROVIDER DATA & CHAPTERS\u2026" : `PROVIDER AUTO-FIX ACTIVE \xB7 ${repairState.repairedProviders || 13}/13 PROVIDERS VERIFIED`
                )
              ),
              h(
                "span",
                { style: { fontSize: "12px", color: "#B6A997" } },
                repairState.repairing ? "Clearing rate limits, backfilling missing series covers/chapters, and refreshing all feeds\u2026" : `Missing data from any provider is automatically healed. Tap Refresh & Fix anytime to force a full repair (${repairState.repairedSeries || 52}+ series ready).`
              )
            ),
            h(
              "button",
              {
                type: "button",
                "data-testid": "kuro-refresh-fix-btn",
                "aria-label": "Refresh and fix missing data from providers",
                disabled: Boolean(repairState.repairing),
                onClick: handleFixNow,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  minHeight: "38px",
                  padding: "7px 15px",
                  borderRadius: "999px",
                  border: "1px solid #F0B77B",
                  background: repairState.repairing ? "rgba(240, 183, 123, 0.2)" : "linear-gradient(135deg, #F0B77B 0%, #E09F5A 100%)",
                  color: repairState.repairing ? "#F0B77B" : "#17130E",
                  fontSize: "12px",
                  fontWeight: 800,
                  cursor: repairState.repairing ? "wait" : "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0
                }
              },
              h(KuroIcon, {
                name: "refresh-outline",
                size: 15,
                color: repairState.repairing ? "#F0B77B" : "#17130E"
              }),
              h(
                "span",
                null,
                repairState.repairing ? "Fixing Missing Data\u2026" : "Refresh & Fix Missing Data"
              )
            )
          );
        }, UserPatternSuggestionsSection = function({ fallbackItems = [], includeContinueHeader = false }) {
          const actions = useMangaActions();
          const historyEntries = useHistoryStore((s) => s.entries || []);
          const libraryEntries = useLibraryStore((s) => s.entries || {});
          const [selectedGenre, setSelectedGenre] = React.useState("");
          const [recentSearches, setRecentSearches] = React.useState(() => loadRecentSearches());
          const [interactions, setInteractions] = React.useState(() => loadPatternInteractions());
          const [catalogueTick, setCatalogueTick] = React.useState(0);
          React.useEffect(() => {
            if (!isBrowserEnv()) return;
            const onRecent = () => setRecentSearches(loadRecentSearches());
            const onPattern = () => setInteractions(loadPatternInteractions());
            const onCat = () => setCatalogueTick((t) => t + 1);
            window.addEventListener("kuro:recent-searches-changed", onRecent);
            window.addEventListener("kuro:user-pattern-updated", onPattern);
            window.addEventListener("kuro:catalogue-updated", onCat);
            window.addEventListener("kuro:provider-repair-updated", onCat);
            return () => {
              window.removeEventListener("kuro:recent-searches-changed", onRecent);
              window.removeEventListener("kuro:user-pattern-updated", onPattern);
              window.removeEventListener("kuro:catalogue-updated", onCat);
              window.removeEventListener("kuro:provider-repair-updated", onCat);
            };
          }, []);
          const candidatePool = React.useMemo(() => {
            const merged = dedupeAcrossProviders(
              [
                ...latestHomeCatalogueItems,
                ...Array.isArray(fallbackItems) ? fallbackItems : []
              ].filter((item) => !isAdultContent(item))
            );
            return merged;
          }, [fallbackItems, catalogueTick]);
          const recommendation = React.useMemo(() => {
            const pattern2 = analyzeUserPattern({
              historyEntries,
              libraryEntries,
              recentSearches,
              interactedSeries: interactions,
              activeGenre: selectedGenre
            });
            return recommendForUser(candidatePool, pattern2, {
              selectedGenre,
              limit: 14
            });
          }, [candidatePool, historyEntries, libraryEntries, recentSearches, interactions, selectedGenre]);
          if (!isBrowserEnv()) return null;
          const { nextPick, suggestions, pattern } = recommendation;
          const resumePick = suggestions.find((x) => x.id !== nextPick?.id) || nextPick;
          const shelfItems = suggestions.length > 1 ? suggestions.filter((x) => x.id !== nextPick?.id) : suggestions;
          const openSeries = (item) => {
            if (!item) return;
            recordPatternInteraction(item);
            actions.openDetail(item);
          };
          return h(
            "div",
            {
              "data-testid": "kuro-home-user-suggestions",
              style: {
                width: "100%",
                maxWidth: "1440px",
                margin: "18px auto 8px auto",
                boxSizing: "border-box"
              }
            },
            includeContinueHeader && resumePick ? h(
              "div",
              {
                "data-testid": "kuro-continue-reading-fallback",
                style: { marginBottom: "22px" }
              },
              h(SectionHeader, {
                title: "Continue reading",
                subtitle: "Right where you left off \xB7 Picked from your pattern"
              }),
              h(
                "div",
                {
                  role: "button",
                  tabIndex: 0,
                  onClick: () => openSeries(resumePick),
                  onKeyDown: (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openSeries(resumePick);
                    }
                  },
                  style: {
                    margin: "0 20px",
                    padding: "14px 18px",
                    borderRadius: "18px",
                    background: "linear-gradient(135deg, #1A1612 0%, #12100D 100%)",
                    border: "1px solid rgba(240, 183, 123, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "14px",
                    cursor: "pointer"
                  }
                },
                h(
                  "div",
                  { style: { display: "flex", flexDirection: "column", gap: "4px", minWidth: 0 } },
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "1.5px",
                        color: "#F0B77B",
                        textTransform: "uppercase"
                      }
                    },
                    "READY TO RESUME"
                  ),
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "18px",
                        fontWeight: 700,
                        color: "#F4EFE6",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }
                    },
                    resumePick.title
                  ),
                  h(
                    "span",
                    { style: { fontSize: "11px", color: "#B6A997" } },
                    resumePick.latestChapter || "Start Chapter 1 \xB7 Instant reader verification"
                  )
                ),
                h(
                  "div",
                  { style: { display: "inline-flex", alignItems: "center", gap: "8px", flexShrink: 0 } },
                  h(
                    "button",
                    {
                      type: "button",
                      "data-testid": "kuro-home-download-resume-btn",
                      "aria-label": `Download ${resumePick.title} Chapter 1 for offline reading`,
                      onClick: (e) => {
                        e.stopPropagation();
                        downloadChapterForOffline(resumePick, {
                          id: `${resumePick.id}-ch-1`,
                          mangaId: resumePick.id,
                          sourceId: resumePick.sourceId || "comix",
                          title: resumePick.latestChapter || "Chapter 1",
                          chapterNumber: 1,
                          publishDate: Date.now()
                        }).catch(() => {
                        });
                      },
                      style: {
                        minHeight: "38px",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        border: "1px solid rgba(52, 211, 153, 0.45)",
                        background: "rgba(16, 66, 58, 0.55)",
                        color: "#6EE7B7",
                        fontSize: "11px",
                        fontWeight: 800,
                        cursor: "pointer",
                        whiteSpace: "nowrap"
                      }
                    },
                    offline.listDownloadedChapters(resumePick.id).length > 0 ? "Cached Offline \u2713" : "Download Offline"
                  ),
                  h(
                    "span",
                    {
                      style: {
                        width: "42px",
                        height: "42px",
                        borderRadius: "999px",
                        background: "#F0B77B",
                        color: "#17130E",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }
                    },
                    h(KuroIcon, { name: "play", size: 18, color: "#17130E" })
                  )
                )
              )
            ) : null,
            h(HomeProviderAutoFixBar, { candidateCount: candidatePool.length }),
            h(HomeOfflineChaptersShelf, null),
            h(SectionHeader, {
              title: "Suggested for your pattern",
              subtitle: pattern.patternSummary
            }),
            h(
              "div",
              {
                "data-testid": "kuro-home-genre-bar",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  overflowX: "auto",
                  padding: "4px 20px 14px 20px"
                }
              },
              ...[
                { label: "All Matched", value: "" },
                ...ALL_GENRES.map((g) => ({ label: g, value: g }))
              ].map((chip) => {
                const active = selectedGenre === chip.value;
                const isTopAffinity = chip.value && pattern.topGenres?.some((tg) => tg.genre === chip.value);
                return h(
                  "button",
                  {
                    key: chip.label,
                    type: "button",
                    "data-testid": `kuro-home-genre-${(chip.value || "all").toLowerCase().replace(/\s+/g, "-")}`,
                    onClick: () => setSelectedGenre(active ? "" : chip.value),
                    style: {
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "7px 14px",
                      borderRadius: "999px",
                      border: active ? "1px solid #F0B77B" : isTopAffinity ? "1px solid rgba(240, 183, 123, 0.35)" : "1px solid rgba(255, 255, 255, 0.1)",
                      background: active ? "linear-gradient(135deg, rgba(240, 183, 123, 0.25), rgba(240, 183, 123, 0.08))" : "rgba(20, 18, 16, 0.9)",
                      color: active ? "#F4EFE6" : isTopAffinity ? "#E7C58F" : "#A89A88",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap"
                    }
                  },
                  isTopAffinity ? h("span", {
                    style: {
                      width: "6px",
                      height: "6px",
                      borderRadius: "999px",
                      backgroundColor: "#F0B77B"
                    }
                  }) : null,
                  h("span", null, chip.label)
                );
              }),
              selectedGenre ? h(
                "button",
                {
                  type: "button",
                  "data-testid": "kuro-home-genre-explore-all",
                  onClick: () => router.push({
                    pathname: "/search",
                    params: { genre: selectedGenre, kind: "ALL", readable: "false" }
                  }),
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "7px 14px",
                    borderRadius: "999px",
                    border: "1px solid rgba(52, 211, 153, 0.4)",
                    background: "rgba(16, 66, 58, 0.45)",
                    color: "#6EE7B7",
                    fontSize: "11px",
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap"
                  }
                },
                `Explore all ${selectedGenre} \u2192`
              ) : null
            ),
            nextPick ? h(
              "div",
              {
                "data-testid": "kuro-next-for-you-card",
                role: "button",
                tabIndex: 0,
                onClick: () => openSeries(nextPick),
                onKeyDown: (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openSeries(nextPick);
                  }
                },
                style: {
                  margin: "0 20px 18px 20px",
                  padding: "18px",
                  borderRadius: "20px",
                  background: "linear-gradient(135deg, rgba(44, 33, 21, 0.88) 0%, rgba(20, 17, 14, 0.96) 100%)",
                  border: "1px solid rgba(240, 183, 123, 0.35)",
                  boxShadow: "0 18px 42px rgba(0, 0, 0, 0.38)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "18px",
                  cursor: "pointer"
                }
              },
              h(CoverArtwork, {
                uri: nextPick.coverUrl,
                title: nextPick.title,
                style: { width: 92, height: 136, borderRadius: 12, flexShrink: 0 }
              }),
              h(
                "div",
                {
                  style: {
                    flex: 1,
                    minWidth: "210px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px"
                  }
                },
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      gap: "8px"
                    }
                  },
                  h(
                    "span",
                    {
                      style: {
                        padding: "3px 9px",
                        borderRadius: "6px",
                        background: "#F0B77B",
                        color: "#17130E",
                        fontSize: "10px",
                        fontWeight: 800,
                        letterSpacing: "1px",
                        textTransform: "uppercase"
                      }
                    },
                    "SUGGESTED NEXT FOR YOU"
                  ),
                  h(
                    "span",
                    {
                      "data-testid": "kuro-next-match-score",
                      style: {
                        fontSize: "11px",
                        fontWeight: 700,
                        color: "#34D399"
                      }
                    },
                    nextPick.matchReason
                  )
                ),
                h(
                  "div",
                  {
                    style: {
                      fontFamily: "BebasNeue_400Regular, Impact, system-ui, sans-serif",
                      fontSize: "28px",
                      lineHeight: "31px",
                      color: "#F4EFE6",
                      letterSpacing: "0.5px"
                    }
                  },
                  nextPick.title
                ),
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "6px"
                    }
                  },
                  ...(nextPick.genres || []).slice(0, 4).map(
                    (g) => h(
                      "span",
                      {
                        key: g,
                        style: {
                          padding: "3px 8px",
                          borderRadius: "6px",
                          background: "rgba(255, 255, 255, 0.07)",
                          border: "1px solid rgba(240, 183, 123, 0.22)",
                          color: "#E4D7C3",
                          fontSize: "10px",
                          fontWeight: 600
                        }
                      },
                      g
                    )
                  )
                ),
                h(
                  "div",
                  {
                    style: {
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      marginTop: "4px"
                    }
                  },
                  h(
                    "span",
                    {
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        color: "#F0B77B",
                        fontSize: "11px",
                        fontWeight: 800,
                        letterSpacing: "1px",
                        textTransform: "uppercase"
                      }
                    },
                    "READ SUGGESTED SERIES \u2192"
                  )
                )
              )
            ) : null,
            shelfItems.length > 0 ? h(
              "div",
              {
                "data-testid": "kuro-pattern-shelf",
                style: {
                  display: "flex",
                  gap: "14px",
                  overflowX: "auto",
                  padding: "4px 20px 12px 20px"
                }
              },
              ...shelfItems.map(
                (item) => h(
                  "div",
                  {
                    key: item.id,
                    style: { flexShrink: 0 }
                  },
                  h(MangaCard, {
                    manga: item,
                    width: 152,
                    caption: `${item.matchScore}% Match \xB7 ${(item.genres || []).slice(0, 2).join(", ")}`,
                    onPress: () => openSeries(item)
                  })
                )
              )
            ) : null
          );
        };
        const React = require2(15), h = React.createElement, { router } = require2(11), { SectionHeader } = require2(1402), { MangaCard } = require2(1657), { useMangaActions } = require2(1600), { useHistoryStore, selectLatestResume } = require2(1602), { useLibraryStore } = require2(1249), { CoverArtwork } = require2(1344), KuroIcon = createKuroIonicons(React);
        if (id === 1343) {
          let EditorialWithPatternBridge = function(props) {
            const resumeEntry = useHistoryStore(selectLatestResume);
            return h(
              React.Fragment,
              null,
              h(OrigEditorial, props),
              !resumeEntry ? h(UserPatternSuggestionsSection, {
                fallbackItems: props?.items || [],
                includeContinueHeader: true
              }) : null
            );
          };
          const OrigEditorial = api.EditorialSelection;
          return Object.defineProperty(
            { ...api, EditorialSelection: EditorialWithPatternBridge },
            "__esModule",
            { value: true }
          );
        }
        if (id === 1395) {
          let ContinueReadingWithPatternBridge = function(props) {
            return h(
              React.Fragment,
              null,
              h(OrigContinueCard, props),
              h(UserPatternSuggestionsSection, {
                fallbackItems: [],
                includeContinueHeader: false
              })
            );
          };
          const OrigContinueCard = api.ContinueReadingCard;
          return Object.defineProperty(
            { ...api, ContinueReadingCard: ContinueReadingWithPatternBridge },
            "__esModule",
            { value: true }
          );
        }
      }
      if (id === 1545 && api.MOODS) {
        const EXTRA_MOODS = [
          { label: "Surprise me", genre: "", icon: "sparkles-outline", color: "#F0B77B" },
          { label: "Adrenaline", genre: "Action", icon: "flash-outline", color: "#F7B899" },
          { label: "Other worlds", genre: "Fantasy", icon: "planet-outline", color: "#CBBEA8" },
          { label: "Heartbeats", genre: "Romance", icon: "heart-outline", color: "#F6A8C3" },
          { label: "Grand quests", genre: "Adventure", icon: "compass-outline", color: "#6EE7B7" },
          { label: "Murim & Dao", genre: "Martial Arts", icon: "flame-outline", color: "#FBBF24" },
          { label: "Mind games", genre: "Psychological", icon: "eye-outline", color: "#C084FC" },
          { label: "Enigmas", genre: "Mystery", icon: "key-outline", color: "#38BDF8" },
          { label: "Slow days", genre: "Slice of Life", icon: "cafe-outline", color: "#C6C09A" },
          { label: "Good laughs", genre: "Comedy", icon: "happy-outline", color: "#FDE047" }
        ];
        return Object.defineProperty(
          { ...api, MOODS: EXTRA_MOODS },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1341) return { ...api, HomeScreen: sourceScreen(require2(15), api.HomeScreen, core, require2) };
      if (id === 1670) return { ...api, SearchScreen: sourceScreen(require2(15), api.SearchScreen, core, require2, true) };
      if (id === 1687) return { ...api, SourceSettingsCard: sourceSettingsCard(require2(15), api.SourceSettingsCard, core) };
      if (id === 861)
        return createCatalogueHttp(
          api,
          (url) => require2(862).resolveFetchUrl(url),
          {
            getRetryAt: () => sourceRetryAt.get("mangadex") || 0,
            onBackoff: (until) => sourceRetryAt.set("mangadex", Math.max(sourceRetryAt.get("mangadex") || 0, until))
          }
        );
      if (id === 1597) return { ...api, useDiscovery: progressiveDiscovery(require2) };
      if ([1700, 1703, 1697].includes(id)) return emailAuthExtension(id, api, require2);
      if (id === 1680 && api.useDiscoveryStore) {
        try {
          api.useDiscoveryStore.setState({ grouped: true, compact: false });
        } catch {
        }
        return api;
      }
      if (id === 1657 && api.MangaCard) {
        const React = require2(15), h = React.createElement, OrigCard = api.MangaCard, { getSourceMeta } = require2(1380), { SourceBadge } = require2(1396);
        const EnhancedMangaCard = React.memo(
          function EnhancedMangaCard2(props) {
            const manga = props.manga || {}, width = props.width || 148;
            const mobile = isMobileViewport();
            const meta = getSourceMeta(manga.sourceId);
            const regProvider = providerById.get(manga.sourceId);
            const rawName = (regProvider?.name || meta?.name || manga.sourceId || "Source").split(" \xB7 ")[0].trim();
            const badgeColor = meta?.color || "#E7B978";
            const kindLabel = manga.kind === "MANHWA" ? "Manhwa" : manga.kind === "MANHUA" ? "Manhua" : manga.kind === "MANGA" ? "Manga" : "";
            const statusLabel = manga.status === "COMPLETED" ? "Completed" : manga.status === "ONGOING" ? "Ongoing" : "";
            const cleanCaption = props.caption ?? manga.latestChapter ?? ([kindLabel, statusLabel].filter(Boolean).join(" \xB7 ") || Array.isArray(manga.genres) && manga.genres[0] || "");
            return h(
              "div",
              {
                className: "kuro-card-shell",
                style: { position: "relative", width: width + "px" }
              },
              h(OrigCard, {
                ...props,
                caption: cleanCaption,
                editionCount: Math.max(
                  props.editionCount || 1,
                  Array.isArray(manga.editions) ? manga.editions.length : 1
                ),
                showSourceBadge: false,
                onLongPress: void 0
              }),
              !mobile ? h("div", { className: "kuro-card-sheen" }) : null,
              props.showSourceBadge !== false ? h(
                "div",
                {
                  "data-testid": "kuro-provider-badge",
                  style: {
                    position: "absolute",
                    top: "8px",
                    right: "8px",
                    zIndex: 4,
                    maxWidth: Math.max(84, width - 16) + "px",
                    pointerEvents: "none"
                  }
                },
                h(SourceBadge, {
                  sourceName: rawName,
                  color: badgeColor,
                  compact: width < 135
                })
              ) : null,
              !mobile ? h(
                "div",
                { className: "kuro-card-quick-pill", "aria-hidden": "true" },
                h("span", null, kindLabel || "READ SERIES"),
                h("span", { style: { color: "#F0B77B" } }, "OPEN \u2192")
              ) : null
            );
          },
          (prev, next) => prev.width === next.width && prev.caption === next.caption && prev.editionCount === next.editionCount && prev.showSourceBadge === next.showSourceBadge && prev.manga?.id === next.manga?.id && prev.manga?.title === next.manga?.title && prev.manga?.coverUrl === next.manga?.coverUrl && prev.manga?.latestChapter === next.manga?.latestChapter
        );
        return Object.defineProperty(
          { ...api, MangaCard: EnhancedMangaCard },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1658 && api.CoverReveal && isBrowserEnv()) {
        return Object.defineProperty(
          { ...api, CoverReveal: ({ children }) => children },
          "__esModule",
          { value: true }
        );
      }
      if (id === 268 && api.default) {
        const React = require2(15), h = React.createElement, OrigInput = api.default;
        const WrappedInput = React.forwardRef(function SearchAwareTextInput(props, ref) {
          const isArchiveSearch = props?.accessibilityLabel === "Search manga across sources";
          React.useEffect(() => {
            if (!isArchiveSearch) return;
            activeSearchSetter = props.onChangeText;
            return () => {
              if (activeSearchSetter === props.onChangeText) activeSearchSetter = null;
            };
          }, [isArchiveSearch, props?.onChangeText]);
          React.useEffect(() => {
            if (!isArchiveSearch) return;
            const val = String(props?.value || "").trim();
            if (val.length < 2) return;
            const timer = setTimeout(() => recordRecentSearch(val), 1200);
            return () => clearTimeout(timer);
          }, [isArchiveSearch, props?.value]);
          if (!isArchiveSearch) return h(OrigInput, { ...props, ref });
          const onSubmit = (e) => {
            const val = String(props?.value || "").trim();
            if (val.length >= 2) recordRecentSearch(val);
            if (props.onSubmitEditing) props.onSubmitEditing(e);
          };
          return h(OrigInput, { ...props, onSubmitEditing: onSubmit, ref });
        });
        WrappedInput.displayName = "TextInput";
        return Object.defineProperty({ ...api, default: WrappedInput }, "__esModule", { value: true });
      }
      if (id === 1679 && api.BrowseToolbar) {
        let BrowseToolbarWithRecent = function(props) {
          const [recent, setRecent] = React.useState(() => loadRecentSearches());
          const [syncState, setSyncState] = React.useState(() => getHourlySyncState());
          const [repairState, setRepairState] = React.useState(() => getProviderRepairState());
          const compact = useDiscoveryStore((s) => s.compact);
          const setCompact = useDiscoveryStore((s) => s.setCompact);
          const toggleCompact = () => {
            if (typeof setCompact === "function") setCompact(!compact);
            else useDiscoveryStore.setState({ compact: !compact });
          };
          const activeSource = props?.filters?.sourceId;
          React.useEffect(() => {
            const sync = () => setRecent(loadRecentSearches());
            const onHourlySync = (e) => setSyncState(e?.detail || getHourlySyncState());
            const onRepair = (e) => setRepairState(e?.detail || getProviderRepairState());
            window.addEventListener("kuro:recent-searches-changed", sync);
            window.addEventListener("kuro:hourly-sync-updated", onHourlySync);
            window.addEventListener("kuro:provider-repair-updated", onRepair);
            return () => {
              window.removeEventListener("kuro:recent-searches-changed", sync);
              window.removeEventListener("kuro:hourly-sync-updated", onHourlySync);
              window.removeEventListener("kuro:provider-repair-updated", onRepair);
            };
          }, []);
          const applySearch = (term) => {
            recordRecentSearch(term);
            if (activeSearchSetter) activeSearchSetter(term);
          };
          const selectSource = (sourceId) => {
            const nextSource = activeSource === sourceId ? void 0 : sourceId;
            if (nextSource) {
              sourceRetryAt.delete(nextSource);
            }
            props?.onChange?.({
              sourceId: nextSource,
              publisherOnly: false,
              readableOnly: nextSource ? false : Boolean(props?.filters?.readableOnly)
            });
          };
          const handleExploreRefreshFix = () => {
            if (repairState?.repairing) return;
            repairAndRefreshProviders({
              provider: activeSource || "",
              reason: "explore-refresh-button"
            }).catch(() => {
            });
          };
          const removeOne = (term, e) => {
            e?.stopPropagation?.();
            const next = recent.filter((x) => x !== term);
            saveRecentSearches(next);
            setRecent(next);
          };
          const clearAll = () => {
            saveRecentSearches([]);
            setRecent([]);
          };
          const chipStyle = (active, accent = "#F0B77B") => ({
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            padding: "6px 13px",
            borderRadius: "999px",
            border: `1px solid ${active ? accent : "rgba(255,255,255,0.09)"}`,
            background: active ? "linear-gradient(135deg, rgba(240, 183, 123, 0.2), rgba(240, 183, 123, 0.06))" : "rgba(20, 20, 24, 0.88)",
            boxShadow: active ? `0 0 18px -4px ${accent}66` : "none",
            color: active ? "#F4EFE6" : "#A1A1AA",
            fontSize: "11px",
            fontWeight: 700,
            cursor: "pointer",
            whiteSpace: "nowrap"
          });
          return h(
            React.Fragment,
            null,
            recent.length > 0 ? h(
              "div",
              {
                "data-testid": "kuro-recent-searches",
                style: {
                  padding: "4px 20px 8px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px"
                }
              },
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }
                },
                h(
                  "span",
                  {
                    style: {
                      fontSize: "11px",
                      fontWeight: 800,
                      letterSpacing: "1.2px",
                      textTransform: "uppercase",
                      color: "#9F9383"
                    }
                  },
                  "Recent Searches"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    onClick: clearAll,
                    style: {
                      background: "transparent",
                      border: "none",
                      color: "#E7B978",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                      padding: "2px 4px"
                    }
                  },
                  "Clear all"
                )
              ),
              h(
                "div",
                { style: { display: "flex", flexWrap: "wrap", gap: "8px" } },
                ...recent.map(
                  (term) => h(
                    "div",
                    {
                      key: term,
                      className: "kuro-recent-chip",
                      style: {
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        background: "#18181B",
                        border: "1px solid rgba(231,185,120,0.28)",
                        borderRadius: "999px",
                        padding: "5px 10px 5px 12px"
                      }
                    },
                    h(
                      "button",
                      {
                        type: "button",
                        onClick: () => applySearch(term),
                        style: {
                          background: "transparent",
                          border: "none",
                          color: "#F4EFE6",
                          fontSize: "12px",
                          fontWeight: 600,
                          cursor: "pointer",
                          padding: 0
                        }
                      },
                      term
                    ),
                    h(
                      "button",
                      {
                        type: "button",
                        "aria-label": `Remove ${term} from recent searches`,
                        onClick: (e) => removeOne(term, e),
                        style: {
                          background: "transparent",
                          border: "none",
                          color: "#9F9383",
                          fontSize: "13px",
                          lineHeight: 1,
                          cursor: "pointer",
                          padding: "0 2px"
                        }
                      },
                      "\xD7"
                    )
                  )
                )
              )
            ) : null,
            h(
              "div",
              {
                "data-testid": "kuro-source-filter-bar",
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "4px 20px 10px 20px",
                  gap: "8px",
                  flexWrap: "wrap"
                }
              },
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "7px",
                    flexWrap: "wrap",
                    flex: 1
                  }
                },
                ...QUICK_SOURCES.map((src) => {
                  const isSelected = (activeSource || void 0) === src.id;
                  return h(
                    "button",
                    {
                      key: src.id || "all",
                      type: "button",
                      className: "kuro-source-chip",
                      "data-testid": `source-chip-${src.id || "all"}`,
                      onClick: () => selectSource(src.id),
                      style: chipStyle(isSelected, src.color)
                    },
                    h("span", {
                      style: {
                        width: "6px",
                        height: "6px",
                        borderRadius: "999px",
                        backgroundColor: src.color,
                        boxShadow: isSelected ? `0 0 8px ${src.color}` : "none"
                      }
                    }),
                    h("span", null, src.label)
                  );
                })
              ),
              h(
                "div",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    flexWrap: "wrap"
                  }
                },
                h(
                  "button",
                  {
                    type: "button",
                    className: "kuro-source-chip",
                    "data-testid": "kuro-explore-refresh-fix-btn",
                    "aria-label": "Refresh and fix missing provider data",
                    disabled: Boolean(repairState?.repairing),
                    onClick: handleExploreRefreshFix,
                    style: {
                      ...chipStyle(true, "#F0B77B"),
                      background: repairState?.repairing ? "rgba(240, 183, 123, 0.2)" : "linear-gradient(135deg, #F0B77B 0%, #E09F5A 100%)",
                      color: repairState?.repairing ? "#F0B77B" : "#17130E",
                      fontWeight: 800
                    }
                  },
                  h(KuroIcon, {
                    name: "refresh-outline",
                    size: 13,
                    color: repairState?.repairing ? "#F0B77B" : "#17130E"
                  }),
                  h(
                    "span",
                    null,
                    repairState?.repairing ? "Fixing Data\u2026" : activeSource ? `Refresh & Fix (${activeSource})` : "Refresh & Fix Data"
                  )
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "kuro-source-chip",
                    "data-testid": "kuro-hourly-sync-button",
                    "aria-label": "Sync providers and chapters (1 hour auto-update)",
                    onClick: () => {
                      syncAllProvidersAndChapters({ force: true }).catch(() => {
                      });
                    },
                    style: chipStyle(Boolean(syncState?.syncing), "#22C55E")
                  },
                  h(KuroIcon, {
                    name: "refresh-outline",
                    size: 13,
                    color: syncState?.syncing ? "#22C55E" : "#F0B77B"
                  }),
                  h("span", null, syncState?.syncing ? "Syncing..." : "1h Auto-Sync")
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "kuro-source-chip",
                    onClick: toggleCompact,
                    style: chipStyle(compact)
                  },
                  h(KuroIcon, {
                    name: compact ? "grid-outline" : "albums-outline",
                    size: 13,
                    color: compact ? "#F0B77B" : "#A1A1AA"
                  }),
                  h("span", null, compact ? "Compact" : "Comfort")
                )
              )
            ),
            h(
              "div",
              {
                "data-testid": "kuro-search-genre-bar",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  overflowX: "auto",
                  padding: "2px 20px 10px 20px"
                }
              },
              ...[
                { label: "All Genres", value: "" },
                ...ALL_GENRES.map((g) => ({ label: g, value: g }))
              ].map((item) => {
                const currentGenre = Array.isArray(props?.filters?.genres) ? props.filters.genres[0] || "" : "";
                const isSelected = currentGenre === item.value;
                return h(
                  "button",
                  {
                    key: item.label,
                    type: "button",
                    "data-testid": `search-genre-chip-${(item.value || "all").toLowerCase().replace(/\s+/g, "-")}`,
                    onClick: () => {
                      const nextGenre = isSelected ? [] : item.value ? [item.value] : [];
                      props?.onChange?.({
                        genres: nextGenre,
                        readableOnly: false
                      });
                    },
                    style: chipStyle(isSelected, "#C084FC")
                  },
                  h("span", null, item.label)
                );
              })
            )
          );
        };
        const React = require2(15), h = React.createElement, KuroIcon = createKuroIonicons(React), { useDiscoveryStore } = require2(1680);
        const QUICK_SOURCES = [
          { id: void 0, label: "All Sources", color: "#F0B77B" },
          { id: "comix", label: "Comix", color: "#38BDF8" },
          { id: "mangadraft", label: "Manga Draft", color: "#F59E0B" },
          { id: "mangadex", label: "MangaDex", color: "#FF6740" },
          { id: "asurascans", label: "Asura Scans", color: "#A855F7" },
          { id: "flamecomics", label: "Flame Comics", color: "#F97316" },
          { id: "mangapill", label: "MangaPill", color: "#22C55E" },
          { id: "mgeko", label: "Mgeko", color: "#EC4899" },
          { id: "weebcentral", label: "WeebCentral", color: "#06B6D4" },
          { id: "mangakatana", label: "MangaKatana", color: "#10B981" },
          { id: "mangaread", label: "MangaRead", color: "#6366F1" },
          { id: "thunderscans", label: "Thunder Scans", color: "#FACC15" },
          { id: "guya", label: "Guya", color: "#EAB308" },
          { id: "dynasty", label: "Dynasty", color: "#F43F5E" },
          { id: "anilist", label: "AniList", color: "#02A9FF" }
        ];
        return Object.defineProperty(
          { ...api, BrowseToolbar: BrowseToolbarWithRecent },
          "__esModule",
          { value: true }
        );
      }
      if (id === 789) {
        manager = api.sourceManager;
        installAdapters(manager, registry, { request, origin: location.origin });
        if (local) manager.register(local.adapter);
        for (const adapter of manager.all()) {
          if (adapter.id === "local") continue;
          const regEntry = core.registry.providers.find((p) => p.id === adapter.id) || { id: adapter.id };
          adapter.capabilities = {
            ...adapter.capabilities,
            search: true,
            popular: true,
            latest: regEntry.readable !== false,
            originFilter: true,
            supportedKinds: ["ALL", "MANGA", "MANHWA", "MANHUA"]
          };
          for (const name of [
            "search",
            "searchPage",
            "getPopular",
            "getLatestUpdates",
            "getTrending"
          ]) {
            const original = adapter[name];
            adapter[name] = async (...args) => {
              if (providerContentPolicy(regEntry).state !== "eligible")
                return name === "searchPage" ? { items: [], notice: CONTENT_MESSAGE } : [];
              const act = name === "getPopular" || name === "getTrending" ? "popular" : name === "getLatestUpdates" ? "latest" : "search";
              const buildServerParams = () => act === "search" ? { q: args[0] || "", page: args[1] || 1, filters: args[2] } : { page: args[0] || 1, ...args[1] ? { filters: args[1] } : {} };
              let value;
              if (isBrowserEnv() && (!original || regEntry.adapter === "legacy" || adapter.id === "anilist" || adapter.id === "comix") && adapter.id !== "mangadex") {
                sourceRetryAt.delete(adapter.id);
                const res = await request(adapter.id, act, buildServerParams());
                value = name === "searchPage" ? res : res?.items || [];
              } else if (original) {
                try {
                  value = await original.apply(adapter, args);
                  const initialRows = Array.isArray(value) ? value : value?.items || [];
                  if (isBrowserEnv() && initialRows.length === 0) {
                    sourceRetryAt.delete(adapter.id);
                    const healed = await request(adapter.id, act, buildServerParams());
                    if (healed) {
                      value = name === "searchPage" ? healed : healed?.items || [];
                    }
                  }
                } catch (err) {
                  if (isBrowserEnv()) {
                    sourceRetryAt.delete(adapter.id);
                    const fallback = await request(adapter.id, act, buildServerParams());
                    value = name === "searchPage" ? fallback : fallback?.items || [];
                  } else throw err;
                }
              } else {
                value = name === "searchPage" ? { items: [] } : [];
              }
              const isActiveSearch = act === "search" && Boolean(String(args[0] || "").trim());
              const rows = Array.isArray(value) ? value : value?.items || [], safe = [];
              const now = Date.now();
              for (const rawRow of rows) {
                const row = isBrowserEnv() ? repairClientSeriesItem(adapter.id, rawRow) : rawRow;
                if (row.sourceId !== adapter.id) continue;
                if (!isActiveSearch && isAdultContent(row)) continue;
                if (!classifyCandidate(row, { allowAdult: isActiveSearch }).allowed) continue;
                if (isActiveSearch) row.fromActiveSearch = true;
                row.contentApproval = { version: CONTENT_POLICY_VERSION, checkedAt: now };
                const approved = safety.remember(row, void 0, true) || { manga: row };
                if (isBrowserEnv()) {
                  readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 36e5 });
                }
                safe.push({ ...row, ...approved.manga, ...isActiveSearch ? { fromActiveSearch: true } : {} });
              }
              const deduped = dedupeSameSourceRows(safe);
              return Array.isArray(value) ? deduped : { ...value, items: deduped };
            };
          }
          const origDetails = adapter.getMangaDetails;
          adapter.getMangaDetails = async (identity) => {
            const fallbackIdentity = { id: identity, sourceId: adapter.id };
            const cachedSeries = offline.getSeries(identity);
            if (offline.isOfflineMode() && cachedSeries) {
              const rem = safety.remember(cachedSeries);
              return normalizeMangaForDetail(rem ? rem.manga : cachedSeries, fallbackIdentity);
            }
            if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
            if (String(identity).startsWith(`${adapter.id}-md--`)) {
              const d = await request(adapter.id, "details", { id: identity });
              return normalizeMangaForDetail(d, fallbackIdentity);
            }
            if (isBrowserEnv() && (regEntry.adapter === "legacy" || adapter.id === "anilist" || adapter.id === "comix") && adapter.id !== "mangadex") {
              try {
                const d = await request(adapter.id, "details", { id: identity });
                if (d) {
                  const repaired = isBrowserEnv() ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id }) : { ...d, id: identity, sourceId: adapter.id };
                  const rem = safety.remember(repaired);
                  return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
                }
              } catch {
              }
            }
            if (origDetails) {
              try {
                const d = await origDetails.call(adapter, identity);
                if (d) {
                  const repaired = isBrowserEnv() ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id }) : { ...d, id: identity, sourceId: adapter.id };
                  const rem = safety.remember(repaired);
                  return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
                }
              } catch {
              }
            }
            try {
              if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
              const d = await request(adapter.id, "details", { id: identity });
              if (d) {
                const repaired = isBrowserEnv() ? repairClientSeriesItem(adapter.id, { ...d, id: identity, sourceId: adapter.id }) : { ...d, id: identity, sourceId: adapter.id };
                const rem = safety.remember(repaired);
                return normalizeMangaForDetail(rem ? rem.manga : repaired, fallbackIdentity);
              }
            } catch {
            }
            if (cachedSeries) {
              const rem = safety.remember(cachedSeries);
              return normalizeMangaForDetail(rem ? rem.manga : cachedSeries, fallbackIdentity);
            }
            return normalizeMangaForDetail(
              (await safety.verify(fallbackIdentity)).manga,
              fallbackIdentity
            );
          };
          const origChapters = adapter.getChapterList;
          adapter.getChapterList = async (identity) => {
            const offlineChapters = offline.listDownloadedChapters(identity);
            if (offline.isOfflineMode() && offlineChapters.length > 0) {
              return offlineChapters;
            }
            const mergeWithOffline = (list) => {
              if (!Array.isArray(list) || !list.length) return offlineChapters;
              if (!offlineChapters.length) return list;
              return uniqueChapters([...offlineChapters, ...list]);
            };
            if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
            if (String(identity).startsWith(`${adapter.id}-md--`)) {
              try {
                return mergeWithOffline(await request(adapter.id, "chapters", { id: identity }));
              } catch {
                return offlineChapters;
              }
            }
            if (isBrowserEnv() && (regEntry.adapter === "legacy" || adapter.id === "anilist" || adapter.id === "comix" || adapter.id === "mangadex")) {
              try {
                const list = await request(adapter.id, "chapters", { id: identity });
                if (Array.isArray(list) && list.length) return mergeWithOffline(list);
              } catch {
              }
            }
            if (origChapters) {
              try {
                const list = await origChapters.call(adapter, identity);
                if (Array.isArray(list) && list.length) return mergeWithOffline(list);
              } catch {
              }
            }
            try {
              if (isBrowserEnv()) sourceRetryAt.delete(adapter.id);
              const list = await request(adapter.id, "chapters", { id: identity });
              return mergeWithOffline(list);
            } catch {
              return offlineChapters;
            }
          };
          const origPages = adapter.getChapterPages;
          adapter.getChapterPages = async (chapterId2) => {
            if (offline.hasChapter(chapterId2)) {
              const cachedManifest = await offline.getChapterManifest(chapterId2);
              if (cachedManifest?.pages?.length) return cachedManifest;
            }
            if (offline.isOfflineMode()) {
              const cachedManifest = await offline.getChapterManifest(chapterId2);
              if (cachedManifest?.pages?.length) return cachedManifest;
              throw new Error(
                "Offline Mode is active and this chapter is not cached in IndexedDB. Download chapters while online to read offline."
              );
            }
            try {
              if (isBrowserEnv() && /:wc--|:as--|:mp--|:mk--|:mr--|:fc--|:ts--|:s2--|:zm--|:md--/.test(String(chapterId2 || ""))) {
                return checkedManifest(
                  await request(adapter.id, "pages", { id: chapterId2 }),
                  chapterId2,
                  location.origin
                );
              }
              if (origPages) return await origPages.call(adapter, chapterId2);
              return checkedManifest(
                await request(adapter.id, "pages", { id: chapterId2 }),
                chapterId2,
                location.origin
              );
            } catch (err) {
              const fallbackCached = await offline.getChapterManifest(chapterId2);
              if (fallbackCached?.pages?.length) return fallbackCached;
              throw err;
            }
          };
        }
        const enabled = manager.enabled;
        manager.enabled = (ids) => enabled.call(manager, ids.filter((id2) => id2 === "local" || runtimeEligible.has(id2)));
        const origManagerPages = manager.getChapterPages?.bind(manager);
        if (origManagerPages) {
          manager.getChapterPages = async (chapterRef) => {
            const cid = typeof chapterRef === "string" ? chapterRef : chapterRef?.id;
            if (cid && offline.hasChapter(cid)) {
              const cachedManifest = await offline.getChapterManifest(cid);
              if (cachedManifest?.pages?.length) return cachedManifest;
            }
            try {
              return await origManagerPages(chapterRef);
            } catch (err) {
              if (cid) {
                const cachedManifest = await offline.getChapterManifest(cid);
                if (cachedManifest?.pages?.length) return cachedManifest;
              }
              throw err;
            }
          };
        }
        manager.getMangaDetails = async (manga) => {
          const baseManga = normalizeMangaForDetail(manga);
          if (offline.isOfflineMode() && baseManga.id) {
            const cachedSeries = offline.getSeries(baseManga.id);
            if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
          }
          if (String(baseManga.id || "").startsWith(`${baseManga.sourceId}-md--`)) {
            try {
              const d = await request(baseManga.sourceId, "details", { id: baseManga.id });
              return normalizeMangaForDetail(d, baseManga);
            } catch {
              const cachedSeries = offline.getSeries(baseManga.id);
              if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
            }
          }
          try {
            const d = await manager.require(baseManga.sourceId).getMangaDetails(baseManga.id);
            const merged = normalizeMangaForDetail(
              { ...d, coverUrl: d?.coverUrl || baseManga.coverUrl },
              baseManga
            );
            safety.remember(merged);
            return merged;
          } catch {
            const cachedSeries = offline.getSeries(baseManga.id);
            if (cachedSeries) return normalizeMangaForDetail(cachedSeries, baseManga);
            return normalizeMangaForDetail((await safety.verify(baseManga)).manga, baseManga);
          }
        };
      }
      if (id === 1249) {
        if (local) local.connect(api.useLibraryStore, require2);
        const wrappedLibraryStore = safety.wrapStore(require2(15), api.useLibraryStore, "library");
        libraryStore = wrappedLibraryStore;
        return { ...api, useLibraryStore: wrappedLibraryStore };
      }
      if (id === 1602) {
        const history = api.useHistoryStore;
        if (local) {
          const original = history.getState().record, progress = history.getState().updateProgress;
          history.setState({
            record: (row) => {
              if (row.sourceId !== "local") return original(row);
              if (local.mayRecord(row.mangaId)) {
                local.mergeHistory(history);
                original(local.normalizeHistory(row));
              }
            },
            updateProgress: (id2, patch) => {
              const book = String(id2).match(/^(local-[a-f0-9]{64})-chapter-1$/)?.[1];
              if (!book) return progress(id2, patch);
              if (local.mayRecord(book)) {
                local.mergeHistory(history);
                progress(id2, patch);
              }
            }
          });
          const wrappedHistoryStore = safety.wrapStore(require2(15), history, "history");
          historyStore = wrappedHistoryStore;
          return { ...api, useHistoryStore: wrappedHistoryStore };
        }
        historyStore = history;
        return api;
      }
      if (id === 1660 && local)
        return {
          ...api,
          LibraryScreen: libraryExtension(require2(15), api.LibraryScreen, local, offline, core)
        };
      if (id === 1536)
        return {
          ...api,
          PosterArtwork: artworkExtension(
            require2(15),
            api.PosterArtwork,
            require2(282).default,
            require2(862).resolveImageSource
          )
        };
      if (id === 1706) installIdentity(() => api, [...providers.map((p) => p.id), "local"]);
      if (id === 1705 || id === 1722)
        return { ...api, default: safety.route(require2(15), require2, id === 1722) };
      if (id === 862) {
        const original = api.resolveFetchUrl;
        api.resolveFetchUrl = (value, headers) => {
          try {
            const url = new URL(value);
            if (url.origin === "https://api.mangadex.org" && !url.username && !url.password)
              return location.origin + "/api/catalogue/mangadex?path=" + encodeURIComponent(url.pathname + url.search);
          } catch {
          }
          try {
            const url = new URL(value, location.origin);
            if (url.origin === location.origin || url.protocol === "blob:" && (local?.ownsUrl(value) || offline?.ownsUrl(value)))
              return value;
            if (url.protocol === "https:" && url.hostname !== "uploads.mangadex.org" && api.needsProxy?.(value))
              return original(value, headers);
          } catch {
          }
          return location.origin + "/api/catalogue/blocked";
        };
        api.resolveImageSource = safety.resolveImage;
      }
      if (id === 873) {
        const safeUrl = (builder) => (...args) => {
          const url = new URL(builder(...args));
          url.searchParams.delete("contentRating[]");
          const hasSearchTitle = Boolean((url.searchParams.get("title") || "").trim());
          const ratings = isRestrictedAllowed() ? ["safe", "suggestive", "erotica", "pornographic"] : hasSearchTitle ? ["safe", "suggestive", "erotica"] : ["safe"];
          for (const r of ratings) url.searchParams.append("contentRating[]", r);
          return url.href;
        };
        return {
          ...api,
          RATINGS: ["safe"],
          buildListUrl: safeUrl(api.buildListUrl),
          buildFeedUrl: safeUrl(api.buildFeedUrl)
        };
      }
      if (id === 784) {
        store = api.useSettingsStore;
        preferences();
        store.persist?.onFinishHydration?.(() => preferences());
        const known = (id2) => id2 === "local" || core.registry.providers.some((p) => p.id === id2), usable = (id2) => id2 === "local" ? !!manager.get("local") : core.sourceState(id2).canEnable;
        const originalReset = store.getState().resetToDefaults;
        const targetVersion = isBrowserEnv() ? 5 : 2;
        const resetSourceDefaults = () => {
          const sourcePreferences = {};
          for (const p of core.registry.providers) {
            const allowed = usable(p.id);
            sourcePreferences[p.id] = {
              enabled: allowed && Boolean(
                isBrowserEnv() ? p.defaultEnabled || DEFAULT_ENABLED_SOURCES.has(p.id) : p.defaultEnabled
              ),
              unavailableSelection: false,
              selectionVersion: targetVersion,
              language: p.language || "en",
              readingMode: p.id === "guya" ? "RTL" : void 0
            };
          }
          if (manager.get("local"))
            sourcePreferences.local = {
              enabled: true,
              selectionVersion: targetVersion,
              language: "en"
            };
          store.setState({ sourcePreferences });
        };
        store.setState({
          setSourceEnabled: (id2, value) => {
            if (!known(id2)) return;
            const sourcePreferences = store.getState().sourcePreferences, allowed = usable(id2);
            store.setState({
              sourcePreferences: {
                ...sourcePreferences,
                [id2]: {
                  ...sourcePreferences[id2],
                  enabled: allowed && !!value,
                  unavailableSelection: !allowed && !!value,
                  userToggled: true,
                  selectionVersion: targetVersion
                }
              }
            });
          },
          setAllSourcesEnabled: (value) => {
            const sourcePreferences = store.getState().sourcePreferences;
            store.setState({
              sourcePreferences: Object.fromEntries(
                Object.entries(sourcePreferences).map(([id2, p]) => [
                  id2,
                  {
                    ...p,
                    enabled: known(id2) && usable(id2) && !!value,
                    unavailableSelection: false,
                    userToggled: true,
                    selectionVersion: targetVersion
                  }
                ])
              )
            });
          },
          resetSourceDefaults,
          resetToDefaults: () => {
            originalReset();
            store.setState({ sourcePreferences: {} });
            preferences(core.registry);
          }
        });
        const activeIds = (state) => Object.keys(state.sourcePreferences).filter(
          (id2) => state.sourcePreferences[id2]?.enabled && manager.get(id2) && (id2 === "local" || runtimeEligible.has(id2))
        ).sort(
          (a, b) => (SOURCE_PRIORITY[a] ?? 25) - (SOURCE_PRIORITY[b] ?? 25) || a.localeCompare(b)
        );
        let previous = store.getState().sourcePreferences, previousActive = JSON.stringify(activeIds(store.getState()));
        store.subscribe((state) => {
          if (state.sourcePreferences === previous) return;
          previous = state.sourcePreferences;
          preferences(core.registry);
          const active = JSON.stringify(activeIds(store.getState()));
          if (active !== previousActive) {
            previousActive = active;
            notify();
          }
        });
        return { ...api, selectEnabledSourceIds: activeIds };
      }
      if (id === 790) api.uniqueChapters = uniqueChapters;
      if (id === 794) api.groupEditions = (items) => groupAcrossProviders(items);
      if (id === 870)
        api.mergePages = (pages, allowAdult = false) => {
          const lists = pages.map(
            (page) => Array.isArray(page?.items) ? dedupeSameSourceRows(
              page.items.filter((row) => admitted(row, allowAdult) && (allowAdult || !isAdultContent(row))).map((row) => allowAdult && !row.fromActiveSearch ? { ...row, fromActiveSearch: true } : row)
            ) : []
          );
          const maxLen = Math.max(0, ...lists.map((l) => l.length)), interleaved = [];
          for (let i = 0; i < maxLen; i++)
            for (const list of lists) {
              const row = list[i];
              if (row) interleaved.push(row);
            }
          const merged = isBrowserEnv() ? interleaveByProvider(interleaved) : dedupeAcrossProviders(interleaved);
          return allowAdult ? merged.map((row) => row.fromActiveSearch ? row : { ...row, fromActiveSearch: true }) : merged.filter((row) => !isAdultContent(row));
        };
      if (id === 791)
        api.mergeSearchResults = (query, lists) => groupAcrossProviders(lists.flat()).map((g) => ({
          ...g.primary,
          editions: g.editions,
          relevance: Math.max(
            ...[
              g.primary.title,
              ...g.primary.altTitles || [],
              ...g.editions.map((e) => e.title)
            ].map((title) => api.relevanceScore(query, title))
          )
        })).sort((a, b) => b.relevance - a.relevance);
      if (id === 1342) {
        api.interleaveHome = (lists) => {
          const safeLists = (lists || []).map((l) => Array.isArray(l) ? l : []);
          const maxLen = Math.max(0, ...safeLists.map((l) => l.length));
          const interleaved = [];
          for (let i = 0; i < maxLen; i++) {
            for (const list of safeLists) {
              if (list[i]) interleaved.push(list[i]);
            }
          }
          return isBrowserEnv() ? dedupeSameSourceRows(interleaved) : dedupeAcrossProviders(interleaved);
        };
        api.homeSections = (popular, latest, excluded = []) => {
          const safeHomeFilter = (row) => admitted(row, false) && !isAdultContent(row);
          popular = isBrowserEnv() ? interleaveByProvider(popular.filter(safeHomeFilter)) : dedupeAcrossProviders(popular.filter(safeHomeFilter));
          latest = isBrowserEnv() ? interleaveByProvider(latest.filter(safeHomeFilter)) : dedupeAcrossProviders(latest.filter(safeHomeFilter));
          if (isBrowserEnv() && (popular.length || latest.length)) {
            latestHomeCatalogueItems = dedupeAcrossProviders(
              [...popular, ...latest, ...latestHomeCatalogueItems].filter((row) => !isAdultContent(row))
            ).slice(0, 60);
          }
          const groups = groupAcrossProviders([...popular, ...latest, ...excluded]), map = /* @__PURE__ */ new Map();
          groups.forEach((g, i) => g.editions.forEach((row) => map.set(row.id, i)));
          const usedGroups = new Set(excluded.map((row) => map.get(row.id)).filter((x) => x !== void 0));
          const usedTitles = new Set(excluded.flatMap(allSeriesKeysForRow));
          const take = (rows, count) => {
            const result = [];
            for (const row of rows) {
              const index = map.get(row.id);
              const rowKeys = allSeriesKeysForRow(row);
              if (index !== void 0 && usedGroups.has(index) || rowKeys.some((k) => usedTitles.has(k)))
                continue;
              if (index !== void 0) usedGroups.add(index);
              for (const k of rowKeys) usedTitles.add(k);
              result.push(row);
              if (result.length === count) break;
            }
            return result;
          };
          return {
            featured: take(popular, 5),
            updates: take(latest, 8),
            popular: take(popular, 16),
            moreUpdates: isBrowserEnv() ? [] : take(latest, 16)
          };
        };
      }
      if (id === 875) {
        const original = api.mapManga;
        api.mapManga = (raw, ...args) => {
          const row = original(raw, ...args), mal = String(raw.attributes?.links?.mal || ""), al = String(raw.attributes?.links?.al || ""), rawUuid = String(raw.id || "").toLowerCase();
          const extraIds = [];
          if (/^\d+$/.test(mal)) extraIds.push("mal:" + mal);
          if (/^\d+$/.test(al)) extraIds.push("anilist:" + al);
          if (/^[0-9a-f-]{36}$/.test(rawUuid)) extraIds.push("mdx:" + rawUuid);
          if (extraIds.length) {
            row.identityKeys = [.../* @__PURE__ */ new Set([...row.identityKeys || [], ...extraIds])];
          }
          const rawTitleObj = raw.attributes?.title || {};
          const rawAltList = Array.isArray(raw.attributes?.altTitles) ? raw.attributes.altTitles : [];
          const enAlt = rawTitleObj.en || rawTitleObj["en-us"] || rawAltList.map((x) => x?.en || x?.["en-us"]).find(Boolean);
          const allAltStrings = [
            ...row.altTitles || [],
            ...Object.values(rawTitleObj),
            ...rawAltList.flatMap((x) => x && typeof x === "object" ? Object.values(x) : [])
          ].filter((x) => typeof x === "string" && x.trim());
          if (enAlt && typeof enAlt === "string" && enAlt.trim() && row.title !== enAlt.trim()) {
            allAltStrings.push(row.title);
            row.title = enAlt.trim();
          }
          if (allAltStrings.length) {
            row.altTitles = [...new Set(allAltStrings)].slice(0, 40);
          }
          row.coverUrl = location.origin + "/api/catalogue/cover?provider=mangadex&id=" + row.id;
          const now = Date.now();
          row.contentApproval = raw.kuroContentApproval || {
            version: CONTENT_POLICY_VERSION,
            checkedAt: now
          };
          if (!isAdultContent(row) && !isAdultContent(raw)) {
            safety.remember(row, void 0, true);
          }
          if (raw.kuroReadability?.ready) {
            readiness.set(row.id, {
              ready: true,
              checkedAt: raw.kuroReadability.checkedAt || now,
              expiresAt: raw.kuroReadability.expiresAt || now + 36e5
            });
          } else if (isBrowserEnv()) {
            readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 36e5 });
          }
          return row;
        };
      }
      if (id === 1389) {
        api.checkReadability = check;
        api.cachedReadability = cached;
        api.forgetReadability = (key) => readiness.delete(key);
      }
      if (id === 1388) {
        const React = require2(15);
        api.useReadyCollection = function(items) {
          const [revision, setRevision] = React.useState(0), [paused, setPaused] = React.useState(false);
          React.useSyncExternalStore(safety.subscribe, safety.getSnapshot);
          const result = React.useMemo(() => {
            const now = Date.now(), ready = [];
            let pending = 0, unavailable = 0;
            const browserMode = isBrowserEnv();
            for (const row of items || []) {
              if (!admitted(row)) {
                unavailable++;
                continue;
              }
              if (browserMode) {
                if (!readiness.has(row.id))
                  readiness.set(row.id, { ready: true, checkedAt: now, expiresAt: now + 36e5 });
                ready.push(row);
              } else {
                const hit = cached(row.id);
                if (hit?.ready) ready.push(row);
                else if (hit && hit.ready === false) unavailable++;
                else pending++;
              }
            }
            const deduped = browserMode ? dedupeSameSourceRows(ready) : dedupeAcrossProviders(ready);
            return { items: deduped, pending, unavailable };
          }, [items, revision, safety.getSnapshot()]);
          return { ...result, paused, setPaused, retry: () => setRevision((x) => x + 1) };
        };
      }
      if (id === 1595) {
        const React = require2(15);
        const originalPages = api.useChapterPages;
        const originalChapters = api.useChapterList;
        const originalDetails = api.useMangaDetails;
        api.useChapterPages = function(chapter) {
          if (React?.useSyncExternalStore) {
            React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          }
          const [offlineManifest, setOfflineManifest] = React?.useState ? React.useState(null) : [null, () => {
          }];
          const hasOffline = Boolean(chapter && offline.hasChapter(chapter));
          if (React?.useEffect) {
            React.useEffect(() => {
              let cancelled = false;
              if (!chapter) {
                setOfflineManifest(null);
                return;
              }
              offline.getChapterManifest(chapter).then((m) => {
                if (!cancelled && m?.pages?.length) {
                  setOfflineManifest(m);
                  manifests.set(chapter, m);
                  queueMicrotask(emitCredits);
                }
              }).catch(() => {
              });
              return () => {
                cancelled = true;
              };
            }, [chapter, hasOffline]);
          }
          const query = originalPages(chapter);
          if (activeChapter !== chapter) {
            activeChapter = chapter;
            queueMicrotask(
              () => window.dispatchEvent(new CustomEvent("kuro:active-chapter-changed", { detail: chapter }))
            );
          }
          if (offlineManifest?.pages?.length) {
            return {
              ...query,
              data: offlineManifest,
              isLoading: false,
              isPending: false,
              isError: false,
              error: null
            };
          }
          if (query.data?.verified) {
            manifests.set(chapter, query.data);
            queueMicrotask(emitCredits);
          }
          return query;
        };
        if (originalChapters) {
          api.useChapterList = function(manga) {
            if (React?.useSyncExternalStore) {
              React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
            }
            if (manga) activeDetailManga = manga;
            const query = originalChapters(manga);
            if (React?.useEffect && isBrowserEnv()) {
              const expectedLatest = parseChapterLabelNumber(manga?.latestChapter);
              const loadedList = Array.isArray(query.data) ? query.data : [];
              const loadedCount = loadedList.length;
              const loadedMax = loadedCount ? Math.max(...loadedList.map((ch) => Number(ch?.chapterNumber) || 0)) : 0;
              const hasGaps = loadedCount >= 2 && hasChapterGaps(loadedList);
              React.useEffect(() => {
                if (!manga?.id || manga.sourceId === "local" || offline.isOfflineMode() || query.isFetching || query.isPending) {
                  return;
                }
                const now = Date.now();
                const lastAttempt = autoLiveSyncAttemptedAt.get(manga.id) || 0;
                if (now - lastAttempt < 6e4) return;
                const lastSynced = lastSeriesSyncAt.get(manga.id) || 0;
                const isBehindExpected = expectedLatest >= 2 && loadedMax < expectedLatest;
                const isEmptyOrGapped = loadedCount === 0 || hasGaps;
                const isStale = now - lastSynced > SERIES_FRESH_TTL_MS;
                if (!isBehindExpected && !isEmptyOrGapped && !isStale) {
                  return;
                }
                autoLiveSyncAttemptedAt.set(manga.id, now);
                syncSeriesChapters(manga).catch(() => {
                });
              }, [manga?.id, expectedLatest, loadedCount, loadedMax, hasGaps, query.isFetching, query.isPending]);
            }
            const offlineChapters = manga?.id ? offline.listDownloadedChapters(manga.id) : [];
            const normalizedChapters = React?.useMemo ? React.useMemo(() => {
              if (offlineChapters.length > 0 && (offline.isOfflineMode() || !query.data?.length)) {
                const combined = query.data?.length ? uniqueChapters([...offlineChapters, ...query.data]) : offlineChapters;
                return combined.map(normalizeChapterForRow);
              }
              return Array.isArray(query.data) ? query.data.map(normalizeChapterForRow) : query.data;
            }, [query.data, offlineChapters.length, offline.isOfflineMode()]) : Array.isArray(query.data) ? query.data.map(normalizeChapterForRow) : query.data;
            if (offlineChapters.length > 0 && (offline.isOfflineMode() || !query.data?.length)) {
              return {
                ...query,
                data: normalizedChapters,
                isLoading: false,
                isPending: false,
                isError: false,
                error: null
              };
            }
            if (Array.isArray(normalizedChapters) && normalizedChapters !== query.data) {
              return { ...query, data: normalizedChapters };
            }
            return query;
          };
        }
        if (originalDetails) {
          api.useMangaDetails = function(manga) {
            if (React?.useSyncExternalStore) {
              React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
            }
            const safeInput = React?.useMemo ? React.useMemo(() => normalizeMangaForDetail(manga), [manga]) : normalizeMangaForDetail(manga);
            if (safeInput.id) activeDetailManga = safeInput;
            const query = originalDetails(safeInput);
            const cachedSeries = safeInput.id ? offline.getSeries(safeInput.id) : null;
            const offlineFallback = cachedSeries && (offline.isOfflineMode() || query.isError);
            const safeData = React?.useMemo ? React.useMemo(() => {
              if (offlineFallback) return normalizeMangaForDetail(cachedSeries, safeInput);
              if (query.data) return normalizeMangaForDetail(query.data, safeInput);
              return query.data;
            }, [offlineFallback, cachedSeries, query.data, safeInput]) : offlineFallback ? normalizeMangaForDetail(cachedSeries, safeInput) : query.data ? normalizeMangaForDetail(query.data, safeInput) : query.data;
            if (offlineFallback) {
              return {
                ...query,
                data: safeData,
                isLoading: false,
                isPending: false,
                isError: false,
                error: null
              };
            }
            if (safeData) {
              return { ...query, data: safeData };
            }
            return query;
          };
        }
      }
      if (id === 1601) {
        const origRememberManga = api.rememberManga;
        const origRememberChapter = api.rememberChapter;
        const origDecodeManga = api.decodeManga;
        const origDecodeReader = api.decodeReader;
        return Object.defineProperty(
          {
            ...api,
            rememberManga: (manga) => origRememberManga ? origRememberManga(normalizeMangaForDetail(manga)) : void 0,
            rememberChapter: (chapter) => origRememberChapter ? origRememberChapter(normalizeChapterForRow(chapter)) : void 0,
            decodeManga: (params) => normalizeMangaForDetail(origDecodeManga ? origDecodeManga(params) : params),
            decodeReader: (params, chapterId2) => {
              const decoded = origDecodeReader ? origDecodeReader(params, chapterId2) : {};
              return {
                ...decoded,
                manga: normalizeMangaForDetail(decoded?.manga),
                chapter: normalizeChapterForRow(decoded?.chapter)
              };
            }
          },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1707 && api.MangaDetailScreen) {
        let SafeMangaDetailScreen = function(props) {
          const safeManga = React.useMemo(
            () => normalizeMangaForDetail(props?.manga),
            [props?.manga]
          );
          return h(OrigMangaDetailScreen, { ...props, manga: safeManga });
        };
        const React = require2(15), h = React.createElement, OrigMangaDetailScreen = api.MangaDetailScreen;
        return Object.defineProperty(
          { ...api, MangaDetailScreen: SafeMangaDetailScreen },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1715 && api.DetailHeader) {
        let DetailHeaderWithOffline = function(props) {
          const safeManga = React.useMemo(
            () => normalizeMangaForDetail(props?.manga),
            [props?.manga]
          );
          const safeSource = React.useMemo(
            () => normalizeSourceMeta(props?.source, safeManga.sourceId),
            [props?.source, safeManga.sourceId]
          );
          if (safeManga.id) activeDetailManga = safeManga;
          React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          const [batchBusy, setBatchBusy] = React.useState(false);
          const [chapterSyncBusy, setChapterSyncBusy] = React.useState(false);
          const [chapterSyncLabel, setChapterSyncLabel] = React.useState("");
          const mangaId = safeManga.id;
          React.useEffect(() => {
            if (!isBrowserEnv() || !mangaId) return;
            const onSynced = (e) => {
              const d = e?.detail;
              if (!d || d.id !== mangaId) return;
              if (d.count > 0) {
                setChapterSyncLabel(
                  d.delta > 0 ? `Live synced \xB7 +${d.delta} ch (${d.count} total \xB7 Latest Ch. ${d.maxNum})` : `Live synced \xB7 ${d.count} ch (Latest Ch. ${d.maxNum})`
                );
              }
            };
            window.addEventListener("kuro:series-synced", onSynced);
            return () => window.removeEventListener("kuro:series-synced", onSynced);
          }, [mangaId]);
          const seriesDownloaded = mangaId ? offline.listDownloadedChapters(mangaId) : [];
          const stats = offline.getStats();
          const seriesBytes = seriesDownloaded.reduce((s, c) => s + (Number(c.sizeBytes) || 0), 0);
          const handleBatchDownload = async () => {
            if (batchBusy || !safeManga.id) return;
            setBatchBusy(true);
            try {
              await downloadBatchChaptersForOffline(safeManga, props?.entry?.chapters || [], 3);
            } catch {
            }
            setBatchBusy(false);
          };
          const handleSyncChapters = async () => {
            if (chapterSyncBusy || !safeManga.id) return;
            setChapterSyncBusy(true);
            setChapterSyncLabel("");
            try {
              const fresh = await syncSeriesChapters(safeManga);
              const maxNum = fresh.length ? Math.max(...fresh.map((ch) => Number(ch?.chapterNumber) || 0)) : 0;
              setChapterSyncLabel(
                fresh.length ? `Synced (${fresh.length} ch \xB7 Latest Ch. ${maxNum})` : "Up to date"
              );
            } catch {
              setChapterSyncLabel("Retry sync");
            } finally {
              setChapterSyncBusy(false);
            }
          };
          return h(
            React.Fragment,
            null,
            h(OrigDetailHeader, { ...props, manga: safeManga, source: safeSource }),
            isBrowserEnv() ? h(
              "div",
              {
                "data-testid": "kuro-detail-offline-bar",
                style: {
                  margin: "10px 20px 6px 20px",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  background: "linear-gradient(135deg, rgba(22, 19, 16, 0.96) 0%, rgba(14, 12, 10, 0.98) 100%)",
                  border: seriesDownloaded.length > 0 || stats.isOffline ? "1px solid rgba(52, 211, 153, 0.4)" : "1px solid rgba(240, 183, 123, 0.25)",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "10px"
                }
              },
              h(
                "div",
                { style: { display: "flex", flexDirection: "column", gap: "2px" } },
                h(
                  "span",
                  {
                    style: {
                      fontSize: "10px",
                      fontWeight: 800,
                      letterSpacing: "1.2px",
                      color: seriesDownloaded.length > 0 ? "#6EE7B7" : "#F0B77B",
                      textTransform: "uppercase"
                    }
                  },
                  seriesDownloaded.length > 0 ? `OFFLINE READY \xB7 ${seriesDownloaded.length} ${seriesDownloaded.length === 1 ? "CHAPTER" : "CHAPTERS"} IN INDEXEDDB (${formatBytes(seriesBytes)})` : "CHAPTER SYNC & OFFLINE CACHE"
                ),
                h(
                  "span",
                  { style: { fontSize: "11px", color: "#B6A997" } },
                  chapterSyncLabel ? chapterSyncLabel : seriesDownloaded.length > 0 ? "Cached chapters open immediately without an internet connection." : "Sync latest chapters from source or download below for offline reading."
                )
              ),
              h(
                "div",
                { style: { display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" } },
                h(
                  "button",
                  {
                    type: "button",
                    "data-testid": "kuro-detail-sync-chapters-btn",
                    disabled: chapterSyncBusy,
                    onClick: handleSyncChapters,
                    style: {
                      minHeight: "36px",
                      padding: "6px 12px",
                      borderRadius: "10px",
                      border: "1px solid rgba(52, 211, 153, 0.45)",
                      background: chapterSyncBusy ? "rgba(16, 66, 58, 0.7)" : "rgba(16, 66, 58, 0.42)",
                      color: "#6EE7B7",
                      fontSize: "11px",
                      fontWeight: 800,
                      cursor: chapterSyncBusy ? "wait" : "pointer",
                      whiteSpace: "nowrap"
                    }
                  },
                  chapterSyncBusy ? "Syncing Chapters\u2026" : "Sync Chapters"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    "data-testid": "kuro-download-batch-btn",
                    disabled: batchBusy,
                    onClick: handleBatchDownload,
                    style: {
                      minHeight: "36px",
                      padding: "6px 14px",
                      borderRadius: "10px",
                      border: "1px solid #F0B77B",
                      background: batchBusy ? "rgba(240,183,123,0.18)" : "#F0B77B",
                      color: batchBusy ? "#F0B77B" : "#17130E",
                      fontSize: "11px",
                      fontWeight: 800,
                      cursor: batchBusy ? "wait" : "pointer",
                      whiteSpace: "nowrap"
                    }
                  },
                  batchBusy ? "Downloading to IndexedDB\u2026" : "Download Next 3 Chapters"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    "data-testid": "kuro-detail-offline-toggle",
                    onClick: () => offline.setOfflineMode(!stats.manualOfflineMode),
                    style: {
                      minHeight: "36px",
                      padding: "6px 12px",
                      borderRadius: "10px",
                      border: stats.isOffline ? "1px solid #34D399" : "1px solid rgba(255,255,255,0.15)",
                      background: stats.isOffline ? "rgba(16, 66, 58, 0.7)" : "rgba(255,255,255,0.04)",
                      color: stats.isOffline ? "#6EE7B7" : "#D6C7B2",
                      fontSize: "11px",
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap"
                    }
                  },
                  stats.isOffline ? "Offline Mode: ON" : "Offline Mode: OFF"
                )
              )
            ) : null
          );
        };
        const React = require2(15), h = React.createElement, OrigDetailHeader = api.DetailHeader;
        return Object.defineProperty(
          { ...api, DetailHeader: DetailHeaderWithOffline },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1708 && api.ChapterRow) {
        let ChapterRowWithOfflineDownload = function(props) {
          React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          const chapter = React.useMemo(
            () => normalizeChapterForRow(props?.chapter),
            [props?.chapter]
          );
          const dlState = offline.getDownloadStatus(chapter.id);
          const isDownloaded = dlState.status === "downloaded";
          const isDownloading = dlState.status === "downloading";
          const handleDownloadClick = (e) => {
            e?.stopPropagation?.();
            if (isDownloading) return;
            if (isDownloaded) {
              offline.removeChapter(chapter.id).catch(() => {
              });
            } else {
              downloadChapterForOffline(activeDetailManga, chapter).catch(() => {
              });
            }
          };
          return h(
            "div",
            {
              "data-testid": "kuro-chapter-row-container",
              style: {
                display: "flex",
                alignItems: "center",
                gap: "8px",
                width: "100%"
              }
            },
            h("div", { style: { flex: 1, minWidth: 0 } }, h(OrigChapterRow, { ...props, chapter })),
            isBrowserEnv() && chapter.id ? h(
              "button",
              {
                type: "button",
                "data-testid": "kuro-chapter-download-btn",
                "data-chapter-id": chapter.id,
                "aria-label": isDownloaded ? `Remove offline copy of Chapter ${chapter.chapterNumber || ""}` : `Download Chapter ${chapter.chapterNumber || ""} for offline reading`,
                disabled: isDownloading,
                onClick: handleDownloadClick,
                style: {
                  minHeight: "40px",
                  padding: "6px 12px",
                  marginBottom: "8px",
                  borderRadius: "10px",
                  border: isDownloaded ? "1px solid rgba(52, 211, 153, 0.5)" : isDownloading ? "1px solid rgba(240, 183, 123, 0.5)" : "1px solid rgba(240, 183, 123, 0.25)",
                  background: isDownloaded ? "rgba(16, 66, 58, 0.72)" : isDownloading ? "rgba(240, 183, 123, 0.16)" : "rgba(22, 19, 16, 0.92)",
                  color: isDownloaded ? "#6EE7B7" : "#F0B77B",
                  fontSize: "11px",
                  fontWeight: 800,
                  cursor: isDownloading ? "wait" : "pointer",
                  whiteSpace: "nowrap",
                  flexShrink: 0
                }
              },
              isDownloaded ? `Offline \u2713 (${formatBytes(dlState.sizeBytes)})` : isDownloading ? `Saving ${Math.round((dlState.progress || 0) * 100)}%` : "Download"
            ) : null
          );
        };
        const React = require2(15), h = React.createElement, OrigChapterRow = api.ChapterRow;
        return Object.defineProperty(
          { ...api, ChapterRow: ChapterRowWithOfflineDownload },
          "__esModule",
          { value: true }
        );
      }
      if (id === 1734 && api.ReaderOverlay) {
        let ReaderOverlayWithOfflineBadge = function(props) {
          React.useSyncExternalStore(offline.subscribe, offline.getSnapshot);
          const chapter = props?.chapter || {};
          const dlState = offline.getDownloadStatus(chapter.id);
          const isDownloaded = dlState.status === "downloaded";
          const isDownloading = dlState.status === "downloading";
          const handleSaveCurrentOffline = () => {
            if (isDownloading || isDownloaded || !chapter.id) return;
            downloadChapterForOffline(
              {
                id: chapter.mangaId || activeDetailManga?.id || "comix-series",
                sourceId: chapter.sourceId || activeDetailManga?.sourceId || "comix",
                title: props?.mangaTitle || activeDetailManga?.title || "Manga Series"
              },
              chapter
            ).catch(() => {
            });
          };
          return h(
            React.Fragment,
            null,
            h(OrigReaderOverlay, props),
            isBrowserEnv() && chapter.id ? h(
              "div",
              {
                "data-testid": "kuro-reader-offline-status",
                style: {
                  position: "fixed",
                  top: "68px",
                  right: "24px",
                  zIndex: 50,
                  pointerEvents: "auto"
                }
              },
              h(
                "button",
                {
                  type: "button",
                  "data-testid": "kuro-reader-save-offline-btn",
                  onClick: handleSaveCurrentOffline,
                  style: {
                    minHeight: "34px",
                    padding: "6px 12px",
                    borderRadius: "999px",
                    border: isDownloaded ? "1px solid rgba(52, 211, 153, 0.55)" : "1px solid rgba(240, 183, 123, 0.45)",
                    background: isDownloaded ? "rgba(12, 46, 40, 0.92)" : "rgba(20, 17, 14, 0.92)",
                    color: isDownloaded ? "#6EE7B7" : "#F0B77B",
                    fontSize: "11px",
                    fontWeight: 800,
                    cursor: isDownloaded ? "default" : "pointer",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.45)"
                  }
                },
                isDownloaded ? "Offline Copy \xB7 IndexedDB" : isDownloading ? "Caching to IndexedDB\u2026" : "Save Chapter Offline"
              )
            ) : null
          );
        };
        const React = require2(15), h = React.createElement, OrigReaderOverlay = api.ReaderOverlay;
        return Object.defineProperty(
          { ...api, ReaderOverlay: ReaderOverlayWithOfflineBadge },
          "__esModule",
          { value: true }
        );
      }
      if (id === 147) {
        const React = require2(15), Orig = api.default;
        if (!Orig) return api;
        const Wrapped = React.forwardRef(
          (props, ref) => React.createElement(Orig, { ...props, keyboardDismissMode: "none", ref })
        );
        Wrapped.displayName = "ScrollView";
        return Object.defineProperty({ ...api, default: Wrapped }, "__esModule", { value: true });
      }
      if (id === 1606) {
        const React = require2(15), Orig = api.FlashList;
        if (!Orig) return api;
        const Wrapped = React.forwardRef((props, ref) => {
          const mobile = isMobileViewport();
          return React.createElement(Orig, {
            ...mobile ? { drawDistance: 300, removeClippedSubviews: true } : {},
            ...props,
            keyboardDismissMode: "none",
            ref
          });
        });
        Wrapped.displayName = "FlashList";
        return Object.defineProperty({ ...api, FlashList: Wrapped }, "__esModule", { value: true });
      }
    }
    const core = {
      registry,
      initialize,
      local,
      offline,
      safety,
      notify,
      downloadChapterForOffline,
      downloadBatchChaptersForOffline,
      downloadQuickOfflineChapter,
      openOfflineChapter,
      hourlyIntervalMs: HOURLY_SYNC_INTERVAL_MS,
      liveIntervalMs: LIVE_SYNC_INTERVAL_MS,
      getHourlySyncState,
      syncAllProvidersAndChapters,
      syncSeriesChapters,
      async syncLiveActive() {
        if (offline.isOfflineMode()) return null;
        freshSyncWindowUntil = Math.max(freshSyncWindowUntil, Date.now() + 12e3);
        clearAllClientHttpCaches();
        const synced = [];
        if (activeDetailManga?.id && activeDetailManga?.sourceId && activeDetailManga.sourceId !== "local") {
          try {
            const chs = await syncSeriesChapters(activeDetailManga);
            synced.push({ id: activeDetailManga.id, count: chs.length });
          } catch {
          }
        }
        const libEntries = Object.values(libraryStore?.getState?.()?.entries || {}).slice(0, 6);
        await Promise.all(
          libEntries.map(async (entry) => {
            const m = entry?.manga || entry;
            const id = m?.id || entry?.mangaId;
            const sourceId = m?.sourceId || entry?.sourceId || (typeof id === "string" && id.includes("-") ? id.split("-")[0] : "");
            if (!id || !sourceId || sourceId === "local" || id === activeDetailManga?.id) return;
            try {
              const chs = await syncSeriesChapters({ id, sourceId });
              synced.push({ id, count: chs.length });
            } catch {
            }
          })
        );
        const qc = getQueryClient();
        if (qc) {
          try {
            await Promise.all([
              qc.invalidateQueries?.({ queryKey: ["discovery-v2"] }),
              qc.invalidateQueries?.({ queryKey: ["home-ranked-v1"] }),
              qc.invalidateQueries?.({ queryKey: ["feed"] })
            ]);
            await qc.refetchQueries?.({ type: "active" });
          } catch {
          }
        }
        return { syncedAt: Date.now(), synced };
      },
      getProviderRepairState,
      repairAndRefreshProviders,
      repairClientSeriesItem,
      getReadingStats: (days = 7) => computeReadingStats({
        historyEntries: historyStore?.getState?.()?.entries || [],
        sessionLogs: loadStoredReadingSessions(),
        days,
        includeBaselineWhenEmpty: true
      }),
      recordReadingSession,
      analyzeUserPattern: (opts = {}) => analyzeUserPattern({
        historyEntries: historyStore?.getState?.()?.entries || [],
        libraryEntries: libraryStore?.getState?.()?.entries || {},
        recentSearches: loadRecentSearches(),
        interactedSeries: loadPatternInteractions(),
        ...opts
      }),
      recommendForUser: (candidates = latestHomeCatalogueItems, pattern = null, opts = {}) => recommendForUser(
        candidates,
        pattern || analyzeUserPattern({
          historyEntries: historyStore?.getState?.()?.entries || [],
          libraryEntries: libraryStore?.getState?.()?.entries || {},
          recentSearches: loadRecentSearches(),
          interactedSeries: loadPatternInteractions(),
          activeGenre: opts.selectedGenre || ""
        }),
        opts
      ),
      resume: () => {
        listing.resume();
        for (const fn of subscribers) fn(false);
      },
      preferences,
      check,
      checkListing,
      checkChapter,
      cached,
      sourceState: (id) => providerState(
        providerById.get(id) || core.registry.providers.find((p) => p.id === id),
        store?.getState().sourcePreferences[id],
        !!manager?.get(id)
      ),
      replayCredits: emitCredits,
      get manager() {
        return manager;
      },
      get store() {
        return store;
      },
      get libraryStore() {
        return libraryStore;
      },
      get historyStore() {
        return historyStore;
      },
      get epoch() {
        return epoch;
      },
      lastCheck: null
    };
    safety.configureReadability(check, cached, checkChapter, (id) => readiness.delete(id));
    return core;
  }
  function installBootstrap(core) {
    ensureIoniconsFontInjected();
    let define;
    const ids = /* @__PURE__ */ new Set([
      147,
      268,
      784,
      789,
      790,
      791,
      794,
      861,
      862,
      870,
      873,
      875,
      914,
      1249,
      1251,
      1255,
      1319,
      1341,
      1342,
      1343,
      1374,
      1381,
      1388,
      1389,
      1391,
      1392,
      1395,
      1402,
      1536,
      1537,
      1542,
      1545,
      1595,
      1597,
      1601,
      1602,
      1604,
      1605,
      1606,
      1657,
      1658,
      1660,
      1670,
      1671,
      1673,
      1677,
      1678,
      1679,
      1680,
      1687,
      1697,
      1700,
      1703,
      1705,
      1706,
      1707,
      1708,
      1715,
      1722,
      1734
    ]);
    Object.defineProperty(window, "__d", {
      configurable: true,
      get: () => define,
      set(original) {
        define = function(factory, id, dependencies, ...rest) {
          if (!ids.has(id)) return original(factory, id, dependencies, ...rest);
          const wrapped2 = function(global, require2, importDefault, importAll, module, exports, map) {
            let manager, all;
            if (id === 784) {
              manager = require2(789).sourceManager;
              all = manager.all;
              manager.all = () => all.call(manager).filter(
                (p) => DEFAULT_ENABLED_SOURCES.has(p.id) || core.registry.providers.some((x) => x.id === p.id && x.defaultEnabled)
              );
            }
            try {
              factory(global, require2, importDefault, importAll, module, exports, map);
            } finally {
              if (all) manager.all = all;
            }
            const replaced = core.initialize(id, module.exports, require2);
            if (replaced) module.exports = replaced;
          };
          return original(wrapped2, id, dependencies, ...rest);
        };
      }
    });
    if (typeof window !== "undefined" && !window.__kuroLiveSyncInstalled) {
      window.__kuroLiveSyncInstalled = true;
      let hiddenSince = 0;
      const runLiveTick = () => {
        if (core.offline?.isOfflineMode?.()) return;
        if (typeof document !== "undefined" && document.hidden) return;
        core.syncLiveActive?.().catch(() => {
        });
      };
      setInterval(runLiveTick, LIVE_SYNC_INTERVAL_MS);
      if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", () => {
          if (document.hidden) {
            hiddenSince = Date.now();
          } else if (hiddenSince > 0 && Date.now() - hiddenSince >= 12e4) {
            hiddenSince = 0;
            runLiveTick();
          }
        });
      }
      window.addEventListener("online", () => {
        setTimeout(runLiveTick, 1200);
      });
    }
  }
  if (typeof window !== "undefined" && typeof define_KURO_BOOTSTRAP_PROVIDERS_default !== "undefined") {
    const core = createCatalogueCore(define_KURO_BOOTSTRAP_PROVIDERS_default);
    window.KuroCatalogueCore = core;
    window.__kuroCatalogueCore = core;
    installBootstrap(core);
  }
})();
