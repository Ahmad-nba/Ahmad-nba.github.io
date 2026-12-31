type Line = [who: "customer" | "reply", text: string];

const opening: Line = ["customer", "Do you still have the blue dress? It is for my sister, she is taller than me."];

const fixed: Line[] = [
  opening,
  ["reply", "Welcome! Reply 1 for catalogue, 2 for orders, 3 for help."],
  ["customer", "I just want the blue one"],
  ["reply", "Sorry, I did not understand. Reply 1, 2 or 3."],
];

const zurisale: Line[] = [
  opening,
  [
    "reply",
    "Yes, the blue one is here. What size do you wear? I can suggest one that will be long enough for her.",
  ],
  ["customer", "I wear a 12"],
  ["reply", "Then let us look at the longer cut in a 12. Should I keep one for her?"],
];

function Chat({ title, lines, brand }: { title: string; lines: Line[]; brand?: boolean }) {
  return (
    <div className={`flex flex-col gap-3.5 p-5 md:p-9 ${brand ? "bg-night text-paper" : "bg-panel"}`}>
      <h3 className="mb-2 text-[21px] leading-snug font-semibold">{title}</h3>
      {lines.map(([who, text]) => (
        <p
          key={text}
          className={`max-w-[84%] rounded-[14px] px-[18px] py-3.5 ${
            who === "customer"
              ? "self-start bg-white text-bark"
              : brand
                ? "self-end bg-lime text-night"
                : "self-end bg-[#6a5048] text-white"
          }`}
        >
          <span className="sr-only">{who === "customer" ? "Customer: " : "Reply: "}</span>
          {text}
        </p>
      ))}
    </div>
  );
}

export function ChatCompare() {
  return (
    <section className="bg-record">
      <div className="wrap section flex flex-col gap-9">
        <div className="flex flex-col gap-4">
          <h2 className="h2 !text-[clamp(30px,3.2vw,46px)]">The decision: a conversation, not a menu</h2>
          <p className="max-w-[720px] text-[19px] md:text-[20px]">
            Many shop bots walk customers through a fixed flow. I chose to design for open conversation, because
            people rarely shop in numbered steps. It is harder to build and harder to keep reliable.
          </p>
        </div>
        <div className="grid gap-7 md:grid-cols-2">
          <Chat title="A fixed flow" lines={fixed} />
          <Chat title="What Zurisale aims for" lines={zurisale} brand />
        </div>
        <p className="text-[16px] text-soft">
          These chats are written to explain the idea. They are not real customer conversations.
        </p>
      </div>
    </section>
  );
}
