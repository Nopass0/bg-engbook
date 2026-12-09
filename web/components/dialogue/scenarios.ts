import { galleryOpeningScenario } from "./gallery-opening-scenario";
import { iceRinkScenario } from "./ice-rink-scenario";
import { partsCounterScenario } from "./parts-counter-scenario";
import { trailCameraScenario } from "./trail-camera-scenario";
import { lanGearScenario } from "./lan-gear-scenario";
import { plantSwapScenario } from "./plant-swap-scenario";
import { recordFairScenario } from "./record-fair-scenario";
import { recyclingDropoffScenario } from "./recycling-dropoff-scenario";
import { monitorSwapScenario } from "./monitor-swap-scenario";
import { eventRadioScenario } from "./event-radio-scenario";
import { wardrobeFittingScenario } from "./wardrobe-fitting-scenario";
import { lanternTrailScenario } from "./lantern-trail-scenario";
import { toolLibraryScenario } from "./tool-library-scenario";
import { ceramicsScenario } from "./ceramics-scenario";
import { muralScenario } from "./mural-scenario";
import { printScenario } from "./print-scenario";
import { filmScenario } from "./film-scenario";
import { photoScenario } from "./photo-scenario";
import { kitchenScenario } from "./kitchen-scenario";
import { studioScenario } from "./studio-scenario";
import { libraryScenario } from "./library-scenario";
import { playtestScenario } from "./playtest-scenario";
import { observatoryScenario } from "./observatory-scenario";
import { rehearsalScenario } from "./rehearsal-scenario";
import { museumScenario } from "./museum-scenario";
import { clinicScenario } from "./clinic-scenario";
import { nightBusScenario } from "./night-bus-scenario";
import { handoverScenario } from "./handover-scenario";
import { parcelScenario } from "./parcel-scenario";
import type { Scenario } from "./model";
import { hotelScenario } from "./hotel-scenario";
import { repairScenario } from "./repair-scenario";

export const scenarios = {
  "playtest-feedback": playtestScenario,
  "library-renewal": libraryScenario,
  "studio-lost-property": studioScenario,
  "community-kitchen": kitchenScenario,
  "photo-walk": photoScenario,
  "film-night": filmScenario,
  "print-desk": printScenario,
  "mural-planning": muralScenario,
  "ceramics-class": ceramicsScenario,
  "tool-library": toolLibraryScenario,
  "lantern-trail": lanternTrailScenario,
  "wardrobe-fitting": wardrobeFittingScenario,
  "event-radio": eventRadioScenario,
  "monitor-swap": monitorSwapScenario,
  "recycling-dropoff": recyclingDropoffScenario,
  "record-fair": recordFairScenario,
  "plant-swap": plantSwapScenario,
  "lan-gear": lanGearScenario,
  "trail-camera": trailCameraScenario,
  "parts-counter": partsCounterScenario,
  "ice-rink": iceRinkScenario,
  "gallery-opening": galleryOpeningScenario,
  "observatory-night": observatoryScenario,
  "night-bus": nightBusScenario,
  "shift-handover": handoverScenario,
  "hotel-after-midnight": hotelScenario,
  "laptop-repair-intake": repairScenario,
  "discord-raid": {
    id: "discord-raid",
    title: "Discord: договориться о рейде",
    level: "A2–B1",
    goal: "Уточни время, предложи вариант и убедись, что твоя роль понятна команде.",
    visual: "discord",
    start: "invite",
    scenes: {
      invite: {
        speaker: "Riley · Discord",
        line: "Hey! Can you join the raid at eight?",
        situation: "Друг пишет в канале команды. Вы живёте в разных часовых поясах.",
        replies: [
          { id: "zone", line: "Sounds good! Is that eight your time or mine?", next: "late", consequence: "Райли уточняет пояс. В твоём городе старт получается слишком поздним.", note: "Your time or mine? — короткое и дружелюбное уточнение, а не возражение." },
          { id: "assume", line: "Sure, see you at eight!", next: "missed", consequence: "Команда ожидала тебя к своему времени, но ты понял «восемь» по-своему.", note: "See you at eight работает после согласования часового пояса. В чате лучше написать точное время и пояс." },
        ],
      },
      late: {
        speaker: "Riley · Discord",
        line: "My time. We could start an hour earlier if that helps.",
        situation: "Сдвиг на час приемлем. В команде уже есть один хилер.",
        replies: [
          { id: "confirm", line: "Seven your time works for me. Do you need a healer or a tank?", next: "role", consequence: "Точное время названо. Теперь команда предлагает тебе роль.", note: "Works for me подтверждает, что вариант подходит. Повторив время, ты снимаешь последнее сомнение." },
          { id: "substitute", line: "I can't make it tonight. Could I join the next one?", next: "replacement", consequence: "Команда успевает подобрать замену, а ты получаешь приглашение на следующий рейд.", note: "I can't make it — естественный способ сообщить, что не получится прийти. Could I…? мягко предлагает другой вариант." },
        ],
      },
      missed: {
        speaker: "Riley · Discord",
        line: "We started ten minutes ago. Are you still coming?",
        situation: "Основная группа уже в игре. Можно восстановить договорённость или оставить её неясной.",
        replies: [
          { id: "repair", line: "Sorry, I got the time zone wrong. Is there still room?", next: "replacement", consequence: "В текущем рейде место занято, но Райли приглашает тебя на следующий.", note: "I got the time zone wrong объясняет ошибку без обвинения, а Is there still room? уточняет, можно ли присоединиться." },
          { id: "vague", line: "Maybe later.", next: "lost", consequence: "Команда не знает, ждать ли тебя, и заканчивает набор без тебя.", note: "Maybe later не даёт команде ни времени, ни подтверждения. Добавь конкретный срок или прямо скажи, что не придёшь." },
        ],
      },
      role: {
        speaker: "Riley · Discord",
        line: "We have a healer, but we still need a tank. Can you switch?",
        situation: "Ты умеешь играть танком, но хочешь немного времени на настройку.",
        replies: [
          { id: "tank", line: "I can switch. Give me five minutes to get ready.", next: "ready", consequence: "Райли знает твою роль и сколько подождать.", note: "I can switch подтверждает действие. Give me five minutes сообщает понятный срок." },
          { id: "healer", line: "I'm more comfortable healing. Can I help next time?", next: "replacement", consequence: "Команда ищет танка сейчас и держит тебя в уме на будущее.", note: "I'm more comfortable + -ing описывает предпочтение без категоричного отказа." },
        ],
      },
      ready: { speaker: "Riley · Discord", line: "Perfect. Seven my time, and you'll tank. See you there!", situation: "Время и роль согласованы. Команда ждёт тебя пять минут.", outcome: "resolved" },
      replacement: { speaker: "Riley · Discord", line: "No worries. I'll tag you when we plan the next raid.", situation: "Договорённость на сегодня изменилась, но контакт сохранён.", outcome: "compromise" },
      lost: { speaker: "Riley · Discord", line: "We'll go ahead without you tonight.", situation: "Время и участие остались неясными. Попробуй вернуться на шаг назад и уточнить, есть ли ещё место.", outcome: "unresolved" },
    },
  },
  "cafe-oat": {
    id: "cafe-oat",
    title: "Кафе: исправить заказ",
    level: "A2",
    goal: "Объясни, что не так с заказом, и уточни состав замены, не обвиняя собеседника.",
    visual: "cafe",
    start: "counter",
    scenes: {
      counter: {
        speaker: "Barista",
        line: "Here’s your latte. Anything else?",
        situation: "Ты просил овсяное молоко, но на стакане нет отметки. Сначала проверь, что внутри.",
        replies: [
          { id: "check", line: "Thanks. Could you check whether this has oat milk?", next: "out", consequence: "Бариста проверяет заказ и обнаруживает, что молоко обычное.", note: "Could you check whether…? — вежливая проверка. Ты не делаешь вывод заранее." },
          { id: "demand", line: "You made it wrong. Fix it.", next: "repair", consequence: "Бариста не понимает, что именно нужно изменить, и просит пояснить.", note: "В этой ситуации Fix it звучит резко и не объясняет ошибку. Назови молоко и то, что тебе нужно." },
        ],
      },
      out: {
        speaker: "Barista",
        line: "Sorry, that’s regular milk. We’re out of oat milk, but we have soy milk.",
        situation: "Овсяного молока нет. Тебе подойдёт соевое или чёрный кофе.",
        replies: [
          { id: "soy", line: "Soy milk is fine. Could you remake it with soy, please?", next: "new-latte", consequence: "Бариста повторяет замену и переделывает латте.", note: "…is fine подтверждает, что замена подходит. With soy чётко задаёт ингредиент." },
          { id: "black", line: "Could I have a black coffee instead?", next: "new-coffee", consequence: "Бариста отменяет латте и готовит другой напиток.", note: "Instead показывает, что это замена заказа, а не дополнительный кофе." },
        ],
      },
      repair: {
        speaker: "Barista",
        line: "I’m sorry. What was wrong with it?",
        situation: "Есть шанс объяснить проблему конкретно или закончить разговор без замены.",
        replies: [
          { id: "recap", line: "I asked for oat milk. Could you check the label, please?", next: "out", consequence: "Бариста понимает, что проверять, и предлагает замену.", note: "I asked for… отсылает к прошлому заказу, а Could you…? переводит разговор к решению." },
          { id: "withdraw", line: "Never mind.", next: "no-change", consequence: "Бариста решает, что помощь больше не нужна, и напиток остаётся прежним.", note: "Never mind обычно закрывает просьбу. Если хочешь замену, лучше прямо назвать её." },
        ],
      },
      "new-latte": { speaker: "Barista", line: "A fresh latte with soy milk, coming right up.", situation: "Состав нового напитка подтверждён.", outcome: "resolved" },
      "new-coffee": { speaker: "Barista", line: "Of course. I’ll replace the latte with a black coffee.", situation: "Ты согласовал другой напиток вместо исходного.", outcome: "compromise" },
      "no-change": { speaker: "Barista", line: "All right. Let me know if you change your mind.", situation: "Заказ не исправлен. Вернись назад и попробуй назвать конкретную проблему.", outcome: "unresolved" },
    },
  },
  "parcel-support": parcelScenario,
  "clinic-appointment": clinicScenario,
  "museum-source-check": museumScenario,
  "rehearsal-habits": rehearsalScenario,
} as const satisfies Readonly<Record<string, Scenario>>;

export type ScenarioId = keyof typeof scenarios;
