// Figma: "create slink 01a–06" (0:691, 0:599, 0:507, 5:766, 0:76, 0:494, 0:387, 0:280, 0:185,
// 6:887, 7:2072). One route, steps in ?step= so the browser back button works.
// Steps: keyword (01a–02b, premium dialog 03) → email (04a/b) → account (05a/b) → done (06).
import { useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import HowToPanel from './HowToPanel.jsx';
import KeywordStep from './KeywordStep.jsx';
import EmailStep from './EmailStep.jsx';
import AccountStep from './AccountStep.jsx';
import DoneStep from './DoneStep.jsx';
import Squiggle from '../../components/Squiggle.jsx';
import { GoBackBurst } from '../../components/Starburst.jsx';
import { normalizeUrl } from '../../utils/validation.js';
import { load, save, delay } from '../../utils/storage.js';
import { FREE_DAYS } from '../../utils/slinks.js';
import './CreateSlink.css';

const DAY = 86400000;
const ORDER = ['keyword', 'email', 'account', 'done'];

export default function CreateSlink() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const target = normalizeUrl(params.get('url'));
  const [draft, setDraft] = useState({ keyword: '', plan: 'free', email: '' });
  const [hasAccount] = useState(() => Boolean(load().account));
  const headingRef = useRef(null);

  // A step is only valid if the earlier steps are complete (e.g. after a refresh).
  let step = params.get('step') || 'keyword';
  if (!ORDER.includes(step)) step = 'keyword';
  if (step !== 'keyword' && !draft.keyword) step = 'keyword';
  if (step === 'account' && !draft.email) step = 'email';

  useEffect(() => {
    document.title = 'Create your Slink — Slink';
  }, []);
  useEffect(() => {
    headingRef.current?.focus();
  }, [step]);

  if (!target) return <Navigate to="/#claim" replace />;

  const go = (next, opts) => {
    const p = new URLSearchParams(params);
    p.set('step', next);
    setParams(p, opts);
  };

  const finish = async (account) => {
    const data = load();
    const now = Date.now();
    data.account = account || data.account;
    data.slinks = [
      ...data.slinks,
      {
        keyword: draft.keyword,
        target,
        plan: draft.plan,
        createdAt: now,
        expiresAt: now + (draft.plan === 'free' ? FREE_DAYS : 365) * DAY,
      },
    ];
    await delay(900);
    save(data);
    go('done', { replace: true });
  };

  const onKeywordDone = async (keyword, plan) => {
    setDraft((d) => ({ ...d, keyword, plan }));
    if (hasAccount) {
      // Signed-in visitors skip email/account (not designed — see plan §5).
      const data = load();
      const now = Date.now();
      data.slinks = [
        ...data.slinks,
        {
          keyword,
          target,
          plan,
          createdAt: now,
          expiresAt: now + (plan === 'free' ? FREE_DAYS : 365) * DAY,
        },
      ];
      save(data);
      go('done');
    } else go('email');
  };

  const goBack = () => {
    if (step === 'keyword' || step === 'done') navigate('/');
    else navigate(-1);
  };

  const pointsTo = step !== 'keyword' && draft.keyword;

  return (
    <div className="create">
      <HowToPanel />
      <main id="main" className="create__main">
        <div className="create__content">
          <dl className="create__summary">
            <div>
              <dt>Your URL</dt>
              <dd className="create__url">{target}</dd>
            </div>
            {pointsTo && (
              <div>
                <dt>Will point to</dt>
                <dd>
                  slink.com/<span className="accent">{draft.keyword}</span>
                </dd>
              </div>
            )}
          </dl>
          <Squiggle className="create__divider" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.2 }}
            >
              {step === 'keyword' && (
                <KeywordStep
                  headingRef={headingRef}
                  initial={draft.keyword}
                  onDone={onKeywordDone}
                />
              )}
              {step === 'email' && (
                <EmailStep
                  headingRef={headingRef}
                  plan={draft.plan}
                  initial={draft.email}
                  onDone={(email) => {
                    setDraft((d) => ({ ...d, email }));
                    go('account');
                  }}
                />
              )}
              {step === 'account' && (
                <AccountStep
                  headingRef={headingRef}
                  onDone={(a) => finish({ ...a, email: draft.email })}
                />
              )}
              {step === 'done' && <DoneStep headingRef={headingRef} isNewAccount={!hasAccount} />}
            </motion.div>
          </AnimatePresence>
        </div>
        <GoBackBurst className="create__goback" onClick={goBack} />
      </main>
    </div>
  );
}
