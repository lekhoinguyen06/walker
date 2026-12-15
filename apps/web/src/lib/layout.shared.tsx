import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { appName, gitConfig } from "./shared";
import WalkerLogo from "@/assets/walker.svg";
import WalkerLightLogo from "@/assets/walker-light.svg";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      // JSX supported
      title: (
        <div>
          <img
            src={WalkerLogo.src}
            alt="Walker Logo"
            className="dark:hidden h-6"
          />
          <img
            src={WalkerLightLogo.src}
            alt="Walker Light Logo"
            className="hidden dark:block h-6"
          />
        </div>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
