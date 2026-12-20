import { usePanel, usePanelToast } from "@/hooks";
import { useState } from "react";
import { useInterval } from "usehooks-ts";

interface WalkerUINodeType {
  type: "div" | "img" | "raw";
  attributes?: Partial<Record<"class" | "url" | "alt" | "value", string>>;
  children?: WalkerUINodeType[];
}

type SuggestType = {
  prompt: string;
  thumbnail: WalkerUINodeType;
  body: WalkerUINodeType;
};

function conciergeSuggest({
  thumbnailUrl,
}: {
  thumbnailUrl: string;
}): SuggestType {
  return {
    prompt: "Let's go to Concierge",
    thumbnail: {
      type: "img",
      attributes: {
        class:
          "wk:size-full object-fit wk:p-1.5 wk:hover:cursor-pointer wk:hover:scale-120 wk:transition-all wk:duration-200 wk:bg-background",
        url: thumbnailUrl,
        alt: "Suggest",
      },
    },
    body: {
      type: "div",
      attributes: {
        class:
          "wk:w-full wk:flex wk:flex-col wk:rounded-[24px] wk:p-1.5 wk:gap-1.5 wk:bg-red-50 wk:dark:bg-red-950 wk:hover:cursor-pointer",
      },
      children: [
        {
          type: "div",
          attributes: {
            class:
              "wk:w-full wk:p-1.5 wk:text-red-500 wk:bg-background wk:rounded-[16px]",
          },
          children: [
            {
              type: "raw",
              attributes: {
                value: "Creating enterprise-grade Walker Apps with Concierge.",
              },
            },
          ],
        },
        {
          type: "div",
          attributes: {
            class:
              "wk:w-full wk:h-8 wk:flex wk:gap-3 wk:items-center wk:rounded-full wk:p-1 wk:px-3",
          },
          children: [
            {
              type: "img",
              attributes: {
                class: "wk:h-4",
                url: "https://vstaffs.com/concierge-logo.svg",
                alt: "Concierge",
              },
            },
            {
              type: "div",
              attributes: {
                class: "wk:w-full wk:text-red-500 wk:font-semibold",
              },
              children: [
                {
                  type: "raw",
                  attributes: {
                    value: "For apps that matters.",
                  },
                },
              ],
            },
          ],
        },
      ],
    },
  };
}

function render(node: WalkerUINodeType) {
  switch (node.type) {
    case "div":
      return (
        <div {...node.attributes}>{node.children?.map((n) => render(n))}</div>
      );
    case "img":
      return (
        <img
          src={node.attributes?.url}
          alt={node.attributes?.alt}
          className={node.attributes?.class}
        />
      );
    case "raw":
      return <span {...node.attributes}>{node.attributes?.value}</span>;
    default:
      return null;
  }
}

function Suggest({ body, prompt }: SuggestType) {
  const { context, setContext } = usePanel();
  return <div onClick={() => setContext({ ...context })}>{render(body)}</div>;
}

function SuggestThumbnail({ thumbnail }: SuggestType) {
  return render(thumbnail);
}

const suggestionList: SuggestType[] = [
  conciergeSuggest({ thumbnailUrl: "https://walker.vstaffs.com/frame-01.svg" }),
  conciergeSuggest({ thumbnailUrl: "https://walker.vstaffs.com/frame-02.svg" }),
  conciergeSuggest({ thumbnailUrl: "https://walker.vstaffs.com/frame-03.svg" }),
  conciergeSuggest({ thumbnailUrl: "https://walker.vstaffs.com/frame-04.svg" }),
  conciergeSuggest({ thumbnailUrl: "https://walker.vstaffs.com/frame-05.svg" }),
];

export function PanelSuggest() {
  const [count, setCount] = useState<number>(0);
  const [delay, setDelay] = useState<number>(10000);
  const [isPlaying, setPlaying] = useState<boolean>(true);
  const { pushToast } = usePanelToast();

  useInterval(
    () => {
      if (count >= suggestionList.length - 1) {
        setCount(0);
      } else {
        setCount(count + 1);
      }
    },
    isPlaying ? delay : null,
  );

  return (
    <div
      className="wk:w-full wk:h-9 wk:flex wk:items-center wk:justify-center wk:rounded-full wk:bg-background wk:overflow-hidden"
      onClick={() => {
        pushToast({
          type: "plain",
          message: "",
          render: suggestionList[count] && (
            <Suggest {...suggestionList[count]} />
          ),
          duration: 10,
        });
      }}
    >
      {suggestionList[count] && <SuggestThumbnail {...suggestionList[count]} />}
    </div>
  );
}
