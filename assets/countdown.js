(() => {
    const getSec = (name) => {
        const el = document.querySelector(`meta[name="${name}"]`);
        if (!el || !el.content) return null;
        const n = parseInt(el.content, 10);
        return Number.isNaN(n) ? null : n;
    };

    const getLang = () => {
        const cookieValue = document.cookie.split('; ').find(row => row.startsWith('language='))?.split('=')[1];
        return cookieValue || 'fr';
    };

    const lang = getLang();

    const i18n = {
        en: { start: "Event starts in ", end: "Event ends in ", past: "Event finished since ", d: [" day", " days"], h: [" hour", " hours"], m: [" minute", " minutes"], s: [" second", " seconds"], err: "it doesn't work" },
        fr: { start: "L'événement commence dans ", end: "L'événement se termine dans ", past: "L'événement est terminé depuis ", d: [" jour", " jours"], h: [" heure", " heures"], m: [" minute", " minutes"], s: [" seconde", " secondes"], err: "ça ne marche pas" },
        es: { start: "El evento comienza en ", end: "El evento termina en ", past: "El evento terminó hace ", d: [" día", " días"], h: [" hora", " horas"], m: [" minuto", " minutos"], s: [" segundo", " segundos"], err: "no funciona" },
        it: { start: "L'evento inizia tra ", end: "L'evento termina tra ", past: "L'evento è terminato da ", d: [" giorno", " giorni"], h: [" ora", " ore"], m: [" minuto", " minuti"], s: [" secondo", " secondi"], err: "non funziona" },
        de: { start: "Event beginnt in ", end: "Event endet in ", past: "Event beendet seit ", d: [" Tag", " Tage"], h: [" Stunde", " Stunden"], m: [" Minute", " Minuten"], s: [" Sekunde", " Sekunden"], err: "funktioniert nicht" },
        pl: { start: "Wydarzenie zaczyna się za ", end: "Wydarzenie kończy się za ", past: "Wydarzenie zakończone od ", d: [" dzień", " dni"], h: [" godzina", " godziny"], m: [" minuta", " minuty"], s: [" sekunda", " sekundy"], err: "nie działa" },
        pt_BR: { start: "O evento começa em ", end: "O evento termina em ", past: "O evento terminou há ", d: [" dia", " dias"], h: [" hora", " horas"], m: [" minuto", " minutos"], s: [" segundo", " segundos"], err: "não funciona" },
        ro: { start: "Evenimentul începe în ", end: "Evenimentul se termină în ", past: "Evenimentul s-a încheiat de ", d: [" zi", " zile"], h: [" oră", " ore"], m: [" minut", " minute"], s: [" secundă", " secunde"], err: "nu funcționează" },
        sk: { start: "Udalosť začína o ", end: "Udalosť končí o ", past: "Udalosť skončila pred ", d: [" deň", " dni"], h: [" hodina", " hodiny"], m: [" minúta", " minúty"], s: [" sekunda", " sekundy"], err: "nefunguje" },
        sl: { start: "Dogodek se začne čez ", end: "Dogodek se konča čez ", past: "Dogodek je končan že ", d: [" dan", " dni"], h: [" ura", " ure"], m: [" minuta", " minute"], s: [" sekunda", " sekunde"], err: "ne deluje" },
        sv: { start: "Evenemanget börjar om ", end: "Evenemanget slutar om ", past: "Evenemanget har slutat för ", d: [" dag", " dagar"], h: [" timme", " timmar"], m: [" minut", " minuter"], s: [" sekund", " sekunder"], err: "fungerar inte" },
        fi: { start: "Tapahtuma alkaa ", end: "Tapahtuma päättyy ", past: "Tapahtuma päättyi ", d: [" päivä", " päivää"], h: [" tunti", " tuntia"], m: [" minuutti", " minuuttia"], s: [" sekunti", " sekuntia"], err: "ei toimi" },
        el: { start: "Το γεγονός ξεκινά σε ", end: "Το γεγονός λήγει σε ", past: "Το γεγονός έληξε πριν από ", d: [" ημέρα", " ημέρες"], h: [" ώρα", " ώρες"], m: [" λεπτό", " λεπτά"], s: [" δευτερόλεπτο", " δευτερόλεπτα"], err: "σφάλμα" },
        ja: { start: "イベント開始まで ", end: "イベント終了まで ", past: "イベント終了から ", d: [" 日", " 日"], h: [" 時間", " 時間"], m: [" 分", " 分"], s: [" 秒", " 秒"], err: "エラー" },
        ko: { start: "이벤트 시작까지 ", end: "이벤트 종료까지 ", past: "이벤트 종료 후 ", d: [" 일", " 일"], h: [" 시간", " 시간"], m: [" 분", " 분"], s: [" 초", " 초"], err: "오류" },
        vi: { start: "Sự kiện bắt đầu sau ", end: "Sự kiện kết thúc sau ", past: "Sự kiện đã kết thúc ", d: [" ngày", " ngày"], h: [" giờ", " giờ"], m: [" phút", " phút"], s: [" giây", " giây"], err: "lỗi" },
        zh_CN: { start: "活动开始于 ", end: "活动结束于 ", past: "活动已结束 ", d: [" 天", " 天"], h: [" 小时", " 小时"], m: [" 分钟", " 分钟"], s: [" 秒", " 秒"], err: "出错" },
        zh_TW: { start: "活動開始於 ", end: "活動結束於 ", past: "活動已結束 ", d: [" 天", " 天"], h: [" 小時", " 小時"], m: [" 分鐘", " 分鐘"], s: [" 秒", " 秒"], err: "出錯" },
        ar: { start: "يبدأ الحدث في ", end: "ينتهي الحدث في ", past: "انتهى الحدث منذ ", d: [" يوم", " أيام"], h: [" ساعة", " ساعات"], m: [" دقيقة", " دقائق"], s: [" ثانية", " ثوان"], err: "خطأ" },
        ru: { start: "Событие начнется через ", end: "Событие закончится через ", past: "Событие завершено ", d: [" день", " дня"], h: [" час", " часа"], m: [" минута", " минуты"], s: [" секунда", " секунды"], err: "ошибка" },
        ca: { start: "L'esdeveniment comença en ", end: "L'esdeveniment acaba en ", past: "L'esdeveniment ha acabat fa ", d: [" dia", " dies"], h: [" hora", " hores"], m: [" minut", " minuts"], s: [" segon", " segons"], err: "no funciona" }
    };

    const t = i18n[lang] || i18n['en'];

    const fmt = (el, s, prefix) => {
        if (s <= 0) { el.textContent = ' '; return; }
        const d = Math.floor(s / 86400);
        const h = Math.floor((s % 86400) / 3600);
        const m = Math.floor((s % 3600) / 60);
        const c = Math.floor(s % 60);

        const getUnit = (val, unitArr) => `${val}${val > 1 ? unitArr[1] : unitArr[0]}`;

        if (d > 0) {
            el.textContent = `${prefix}${getUnit(d, t.d)}, ${getUnit(h, t.h)}`;
        } else if (h > 0) {
            el.textContent = `${prefix}${getUnit(h, t.h)}, ${getUnit(m, t.m)}`;
        } else if (m > 0) {
            el.textContent = `${prefix}${getUnit(m, t.m)}, ${getUnit(c, t.s)}`;
        } else {
            el.textContent = `${prefix}${getUnit(c, t.s)}`;
        }
    };

    const start = getSec('start_in');
    const end = getSec('ends_in');
    if (!start && !end) return;

    const tick = () => {
        const now = Math.floor(Date.now() / 1000);
        const els = document.getElementsByClassName('ctfd-event-countdown');
        for (let i = 0; i < els.length; i++) {
            const el = els[i];
            if (start && now < start) {
                fmt(el, start - now, t.start);
            } else if (end && now < end) {
                fmt(el, end - now, t.end);
            } else if (end) {
                fmt(el, now - end, t.past);
            } else {
                el.textContent = t.err;
            }
        }
    };

    tick();
    setInterval(tick, 1000);
})();
