import { Fragment } from 'react';

/** Runs of Chinese characters (with Chinese punctuation inside a run). */
const ZH_RUN = new RegExp(
  '([\\u4e00-\\u9fff][\\u3000-\\u303f\\u4e00-\\u9fff\\uff00-\\uffef\\s]*[\\u4e00-\\u9fff\\u3000-\\u303f\\uff00-\\uffef]|[\\u4e00-\\u9fff])',
  'u',
);

/**
 * Plain text where Chinese runs inside Thai/English get `lang="zh"` — correct font and
 * pronunciation for screen readers (DESIGN_SYSTEM §10). Text only, never HTML.
 */
export function MixedText({ text }: { text: string }) {
  if (!/[一-鿿]/u.test(text)) return <>{text}</>;
  return (
    <>
      {text.split(ZH_RUN).map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="zh">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
