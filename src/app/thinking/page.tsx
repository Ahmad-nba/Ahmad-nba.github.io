import { Draft, PageHeader, PageIntro } from "@/components/ui";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta(
  "Thinking",
  "Research questions on African-language NLP, conversation and agents that reason in context.",
  "/thinking",
);

const items = [
  {
    kind: "Question",
    title: "Can an AI agent reason like the African entrepreneur who owns the store?",
    text: "A good shop owner reads the person, the season and the stock before answering. I want to know how much of that judgement an agent can learn, and where it should hand over.",
  },
  {
    kind: "Research in progress",
    title: "How do people really trade in Luganda and English at once?",
    text: "I am building a Luganda-English commerce conversation dataset, because real customers switch languages in the middle of a sentence and most systems do not expect it.",
  },
  {
    kind: "Idea",
    title: "Three levels of intelligence in AI: linguistic, contextual, applied",
    text: "Speaking a language is the first level. Understanding the situation is the second. Doing something useful with both is the third.",
  },
];

export default function Thinking() {
  return (
    <>
      <PageHeader />
      <main id="main">
        <PageIntro title="Thinking">
          Open questions, work in progress and ideas. Nothing here is a published paper yet, and each entry says what
          it is.
        </PageIntro>
        <div className="wrap pb-24 md:pb-32">
          <ul className="border-t-2 border-heading">
            {items.map((i) => (
              <li
                key={i.title}
                className="grid gap-x-10 gap-y-3 border-b border-panel-line py-9 md:grid-cols-[180px_1fr] md:py-14"
              >
                <p className="text-soft md:pt-2">{i.kind}</p>
                <div className="flex flex-col gap-4">
                  <h2 className="h2 max-w-[22ch] !text-[clamp(28px,3.2vw,46px)] !font-medium !leading-[1.16]">
                    {i.title}
                  </h2>
                  <p className="max-w-[640px] text-[19px]">{i.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="pt-8">
            <Draft>
              Check the wording of these three entries, and add links to your LinkedIn post and the dataset when they
              are public.
            </Draft>
          </div>
        </div>
      </main>
    </>
  );
}
