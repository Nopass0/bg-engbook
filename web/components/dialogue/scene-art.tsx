import type { Scenario } from "./model";
import styles from "./practice.module.scss";

export function SceneArt({ variant }: { variant: Scenario["visual"] }) {
  if (variant === "hotel") return <img className={styles.art} width="360" height="160" src="/art/hotel-late-arrival/front-desk.webp" alt="Администратор отеля у стойки регистрации поздно вечером." />;
  if (variant === "parcel") return <img className={styles.art} width="360" height="160" src="/art/damaged-parcel/parcel.webp" alt="Почтовая коробка у входной двери." />;
  if (variant === "repair") return <img className={styles.art} width="360" height="160" src="/art/repair-counter/counter.webp" alt="Ноутбук, зарядка и бланк диагностики на стойке мастерской." />;
  if (variant === "transit") return <img className={styles.art} width="360" height="160" src="/art/night-bus/station.webp" alt="Ночной автобус подъезжает к остановке с двумя посадочными площадками." />;
  if (variant === "handover") return <img className={styles.art} width="360" height="160" src="/art/shift-handover/handover.webp" alt="Двое сотрудников у стойки передают журнал смены." />;
  if (variant === "clinic") return <img className={styles.art} width="360" height="160" src="/art/clinic-appointment/reception.webp" alt="У стойки регистратуры сотрудник сверяет календарь приёмов." />;
  if (variant === "museum") return <img className={styles.art} width="360" height="160" src="/art/museum-source-check/studio.webp" alt="Микрофон и редакторская карточка рядом с музейной витриной компаса." />;
  if (variant === "rehearsal") return <img className={styles.art} width="360" height="160" src="/art/rehearsal-habits/studio.webp" alt="Метроном и четыре доли отсчёта рядом с гитарой и барабаном в студии." />;
  if (variant === "observatory") return <img className={styles.art} width="360" height="160" src="/art/observatory-night/dome.webp" alt="Купол обсерватории, подсвеченная терраса и западные облака." />;
  if (variant === "library") return <img className={styles.art} width="360" height="160" src="/art/library-renewal/counter.webp" alt="На стойке библиотеки лежит раскрытый путеводитель и квитанция с точным сроком." />;
  if (variant === "playtest") return <img className={styles.art} width="360" height="160" src="/art/playtest-feedback/desk.webp" alt="Три карточки наблюдений на столе тестировщика у экрана игры." />;
  if (variant === "studio") return <img className={styles.art} width="360" height="160" src="/art/studio-lost-property/counter.webp" alt="Две похожие синие тетради на стойке керамической мастерской." />;
  if (variant === "kitchen") return <img className={styles.art} width="360" height="160" src="/art/community-kitchen/counter.webp" alt="Миски и запасные стаканчики на стойке волонтёрской кухни." />;
  if (variant === "photo") return <img className={styles.art} width="360" height="160" src="/art/photo-walk/overlook.webp" alt="Точка съёмки у воды и длинный путь к мосту." />;
  if (variant === "film") return <img className={styles.art} width="360" height="160" src="/art/film-night/lobby.webp" alt="Две афиши у кассы небольшого кинотеатра." />;
  if (variant === "tools") return <img className={styles.art} width="360" height="160" src="/art/tool-library/cover.webp" alt="Стойка выдачи и полки библиотеки инструментов." />;
  if (variant === "ceramics") return <img className={styles.art} width="360" height="160" src="/art/ceramics-class/cover.webp" alt="Фартук, гончарный круг и горшки на стеллаже." />;
  if (variant === "mural") return <img className={styles.art} width="360" height="160" src="/art/mural-planning/cover.webp" alt="Эскиз птицы и образцы краски у кирпичной стены." />;
  if (variant === "print") return <img className={styles.art} width="360" height="160" src="/art/print-desk/desk.webp" alt="Рядом с экраном предпросмотра стоит библиотечный принтер." />;
  if (variant === "lantern") return <img className={styles.art} width="360" height="160" src="/art/lantern-trail/table.webp" alt="Фишки и карточки на столе рядом с картой реки." />;
  if (variant === "gallery-opening") return <img className={styles.art} width="360" height="160" src="/art/gallery-opening/station.webp" alt="На столе проверочный лист и рамка с отмеченным углом." />;
  if (variant === "ice-rink") return <img className={styles.art} width="360" height="160" src="/art/ice-rink/station.webp" alt="Две пары коньков на скамейке у борта катка." />;
  if (variant === "parts-counter") return <img className={styles.art} width="360" height="160" src="/art/parts-counter/station.webp" alt="На прилавке два приводных ремня рядом с открытым кассетным плеером." />;
  if (variant === "trail-camera") return <img className={styles.art} width="360" height="160" src="/art/trail-camera/station.webp" alt="Фотоловушка и полевой журнал с последней отметкой в 02:14." />;
  if (variant === "lan") return <img className={styles.art} width="360" height="160" src="/art/lan-gear/booth.webp" alt="На турнирной стойке рядом лежат две гарнитуры с разными метками." />;
  if (variant === "plants") return <img className={styles.art} width="360" height="160" src="/art/plant-swap/booth.webp" alt="На стойке обмена стоят два горшка и черенок в прозрачной банке." />;
  if (variant === "records") return <img className={styles.art} width="360" height="160" src="/art/record-fair/stall.webp" alt="Двое посетителей выбирают пластинки у стойки с проигрывателем." />;
  if (variant === "recycling") return <img className={styles.art} width="360" height="160" src="/art/recycling-dropoff/yard.webp" alt="У стойки пункта приёма стоят рядом отсек для картона и контейнер для смешанного сырья." />;
  if (variant === "monitor") return <img className={styles.art} width="360" height="160" src="/art/monitor-swap/desk.webp" alt="Продавец и покупатель у включённого монитора." />;
  if (variant === "radio") return <img className={styles.art} width="360" height="160" src="/art/event-radio/desk.webp" alt="Волонтёры у палатки с рацией и браслетами." />;
  if (variant === "wardrobe") return <img className={styles.art} width="360" height="160" src="/art/wardrobe-fitting/table.webp" alt="На столе театрального ателье лежит сценическая куртка, рядом лист заказа." />;
  const discord = variant === "discord";
  return (
    <svg
      className={styles.art}
      width="360" height="112" viewBox="0 0 360 112"
      role="img"
      aria-label={discord ? "Два участника чата и часы: нужно согласовать время" : "Два стакана у стойки: нужно согласовать, что добавить в кофе"}
    >
      <rect width="360" height="112" rx="18" fill={discord ? "#28244e" : "#422517"} />
      {discord ? (
        <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" fill="none">
          <path stroke="#c2b1ff" d="M32 25h87a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8H83l-18 10v-10H32a8 8 0 0 1-8-8V33a8 8 0 0 1 8-8Z" />
          <path stroke="#a7eeda" d="M241 42h86a8 8 0 0 1 8 8v24a8 8 0 0 1-8 8h-18v9l-17-9h-51a8 8 0 0 1-8-8V50a8 8 0 0 1 8-8Z" />
          <path stroke="#c2b1ff" d="M47 44h56" /><path stroke="#a7eeda" d="M256 61h56" />
          <circle cx="180" cy="56" r="27" stroke="#ffc496" /><path stroke="#ffc496" d="M180 42v15l10 5" />
        </g>
      ) : (
        <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" fill="none">
          <path d="M44 86h272" stroke="#c78661" />
          <path d="M81 42h63l-8 42H89L81 42Zm-4 0h71M91 58h43" stroke="#ffcb9f" />
          <path d="M213 42h63l-8 42h-47l-8-42Zm-4 0h71M223 58h43" stroke="#f0d388" />
          <path d="M102 33c-8-8 9-11 2-18m120 18c-8-8 9-11 2-18" stroke="#ffcb9f" />
          <path d="M161 61h34m-9-9 9 9-9 9" stroke="#fc9e76" />
        </g>
      )}
    </svg>
  );
}
