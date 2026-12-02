import { clsx } from "clsx";
import { Button } from "../ui/button";
import { Modal } from "../ui/modal";
import { routerStore } from "../store/router-store";
import { i18nStore, t } from "../store/i18n-store";
import { rulesExamples, type RulesExample } from "../i18n/translations";

function Example({ word, hint, saidWord }: RulesExample) {
  const [hintStart, hintEnd] = saidWord ? hint.split(saidWord) : [hint];

  return (
    <div className="grid grid-cols-[22px_1fr]">
      <span
        className={clsx(
          "text-sm leading-6",
          saidWord ? "text-error" : "text-success",
        )}
      >
        {saidWord ? "✗" : "✓"}
      </span>
      <p>
        <span className="font-semibold capitalize">{word}</span>
        <span className="text-text/70">
          {" — "}
          {hintStart}
          {saidWord && <span className="text-error">{saidWord}</span>}
          {hintEnd}
        </span>
        {saidWord && (
          <>
            {" "}
            <span className="text-error whitespace-nowrap">
              ({t("doesNotCount")})
            </span>
          </>
        )}
      </p>
    </div>
  );
}

export function RulesScreen() {
  return (
    <Modal>
      <div className="flex flex-col">
        <span className="text-2xl font-semibold text-center">
          {t("howToPlay")}
        </span>
        <p className="text-text/70 mt-4 mb-5 text-balance">{t("rulesText")}</p>

        <div className="space-y-2">
          {rulesExamples[i18nStore.language].map((example) => (
            <Example key={example.word} {...example} />
          ))}
        </div>

        <Button
          variant="success"
          className="mt-6"
          onClick={() => routerStore.closeRules()}
        >
          <span className="font-semibold text-lg">{t("gotIt")}</span>
        </Button>
      </div>
    </Modal>
  );
}
