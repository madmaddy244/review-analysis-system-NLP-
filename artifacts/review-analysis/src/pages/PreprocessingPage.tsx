import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STOPWORDS_SAMPLE = new Set([
  "i","me","my","we","you","he","she","it","they","the","a","an","and","or","but",
  "is","are","was","were","be","been","have","has","do","does","did","in","on","at","to","for","of","with","this","that"
]);

function tokenize(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 1);
}
function removeStopwords(tokens: string[]) {
  return tokens.filter(t => !STOPWORDS_SAMPLE.has(t));
}
function stem(w: string) {
  if (w.endsWith("ing") && w.length > 6) return w.slice(0,-3);
  if (w.endsWith("tion") && w.length > 6) return w.slice(0,-4);
  if (w.endsWith("ed") && w.length > 5) return w.slice(0,-2);
  if (w.endsWith("ly") && w.length > 5) return w.slice(0,-2);
  if (w.endsWith("er") && w.length > 5) return w.slice(0,-2);
  if (w.endsWith("s") && w.length > 4 && !w.endsWith("ss")) return w.slice(0,-1);
  return w;
}

const STAGES = [
  { id:"original",   label:"Raw Text",           icon:"📄", color:"#a855f7", desc:"Input as-is" },
  { id:"tokenized",  label:"Tokenized",          icon:"✂️",  color:"#38bdf8", desc:"Split to words" },
  { id:"stopwords",  label:"Stop Words Removed", icon:"🚫", color:"#f59e0b", desc:"Filter noise" },
  { id:"stemmed",    label:"Stemmed",             icon:"🌱", color:"#10b981", desc:"Root forms" },
];

export default function PreprocessingPage() {
  const [text, setText] = useState("This amazing product worked perfectly and exceeded all my expectations!");
  const [activeStage, setActiveStage] = useState("original");

  const tokens   = tokenize(text);
  const cleaned  = removeStopwords(tokens);
  const stemmed  = cleaned.map(stem);
  const removed  = tokens.filter(t => STOPWORDS_SAMPLE.has(t));

  const stageData: Record<string, string[]> = {
    original: text ? [text] : [],
    tokenized: tokens,
    stopwords: cleaned,
    stemmed,
  };

  const active = STAGES.find(s => s.id === activeStage)!;
  const counts: Record<string, number> = { original: 1, tokenized: tokens.length, stopwords: cleaned.length, stemmed: stemmed.length };

  return (
    <div className="space-y-5">

      {/* Header */}
      <motion.div initial={{ opacity:0, y:-16 }} animate={{ opacity:1, y:0 }}
        className="relative overflow-hidden rounded-2xl border p-5"
        style={{
          background:"linear-gradient(135deg, hsla(195,100%,60%,0.08), hsla(220,22%,9%,0.9))",
          borderColor:"hsla(195,100%,60%,0.25)",
          boxShadow:"0 0 32px hsla(195,100%,60%,0.06)",
        }}
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{background:"linear-gradient(90deg, transparent, hsla(195,100%,60%,0.5), transparent)"}} />
        <h2 className="text-lg font-black text-foreground flex items-center gap-2.5 mb-1">
          <span style={{filter:"drop-shadow(0 0 8px #38bdf8)"}}>🔬</span>
          <span>Preprocessing <span className="shimmer-text">Explorer</span></span>
        </h2>
        <p className="text-sm text-muted-foreground">Watch raw text transform step-by-step through the NLP pipeline before Naive Bayes classification.</p>
      </motion.div>

      {/* Text input */}
      <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.08 }}
        className="rounded-2xl border border-border/60 p-4"
        style={{ background:"hsla(220,22%,9%,0.8)" }}
      >
        <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-2 block">Input Text</label>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          className="w-full h-20 bg-muted/20 rounded-xl p-3 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none outline-none leading-relaxed border border-border/40 focus:border-primary/40 transition-colors"
          placeholder="Type something to explore the pipeline…"
        />
      </motion.div>

      {/* Stage selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {STAGES.map((stage, i) => {
          const isActive = activeStage === stage.id;
          return (
            <motion.button
              key={stage.id}
              initial={{ opacity:0, y:12 }}
              animate={{ opacity:1, y:0 }}
              transition={{ delay: i*0.07 }}
              onClick={() => setActiveStage(stage.id)}
              whileHover={{ y:-2 }}
              whileTap={{ scale:0.97 }}
              className="relative overflow-hidden p-4 rounded-2xl border text-left transition-all"
              style={isActive ? {
                background:`linear-gradient(135deg, ${stage.color}15, ${stage.color}06)`,
                borderColor:`${stage.color}40`,
                boxShadow:`0 0 24px ${stage.color}12, inset 0 0 16px ${stage.color}05`,
              } : {
                background:"hsla(220,22%,9%,0.7)",
                borderColor:"hsla(220,18%,18%,0.6)",
              }}
            >
              {isActive && (
                <motion.div className="absolute top-0 left-0 right-0 h-px"
                  style={{ background:`linear-gradient(90deg, transparent, ${stage.color}70, transparent)` }}
                />
              )}
              <div className="text-2xl mb-2" style={isActive ? { filter:`drop-shadow(0 0 8px ${stage.color})` } : {}}>
                {stage.icon}
              </div>
              <div className="text-sm font-bold text-foreground mb-0.5">{stage.label}</div>
              <div className="text-[10px] text-muted-foreground">{stage.desc}</div>
              <motion.div
                className="mt-2 text-xl font-black"
                style={{ color: isActive ? stage.color : "hsl(215,20%,45%)" }}
                key={counts[stage.id]}
                initial={{ scale:1.3, opacity:0 }}
                animate={{ scale:1, opacity:1 }}
              >
                {counts[stage.id]}
              </motion.div>
              {isActive && (
                <motion.div layoutId="stageUnderline" className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full"
                  style={{ background: stage.color, boxShadow:`0 0 8px ${stage.color}` }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Pipeline arrow */}
      <div className="flex items-center gap-0 px-4">
        {STAGES.map((stage, i) => (
          <div key={stage.id} className="flex items-center flex-1">
            <motion.div
              className="w-3 h-3 rounded-full border-2 flex-shrink-0"
              style={{
                borderColor: activeStage === stage.id ? stage.color : "hsla(220,18%,25%,0.8)",
                backgroundColor: activeStage === stage.id ? `${stage.color}30` : "transparent",
                boxShadow: activeStage === stage.id ? `0 0 10px ${stage.color}` : "none",
              }}
              animate={activeStage === stage.id ? { scale:[1,1.3,1] } : {}}
              transition={{ duration:1.5, repeat: Infinity }}
            />
            {i < STAGES.length-1 && (
              <div className="flex-1 h-px mx-1" style={{
                background: `linear-gradient(90deg, ${STAGES[i].color}40, ${STAGES[i+1].color}30)`,
              }} />
            )}
          </div>
        ))}
      </div>

      {/* Stage output */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage}
          initial={{ opacity:0, y:16 }}
          animate={{ opacity:1, y:0 }}
          exit={{ opacity:0, y:-10 }}
          transition={{ duration:0.25 }}
          className="relative overflow-hidden rounded-2xl border p-5"
          style={{
            background:`linear-gradient(135deg, ${active.color}08, hsla(220,22%,9%,0.9))`,
            borderColor:`${active.color}25`,
          }}
        >
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background:`linear-gradient(90deg, transparent, ${active.color}50, transparent)` }}
          />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <span style={{ filter:`drop-shadow(0 0 6px ${active.color})` }}>{active.icon}</span>
              {active.label}
            </h3>
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full border"
              style={{ color:active.color, borderColor:`${active.color}30`, background:`${active.color}10` }}
            >
              {stageData[activeStage].length} {activeStage === "original" ? "text" : "tokens"}
            </span>
          </div>

          {activeStage === "original" ? (
            <div className="rounded-xl p-4 border border-border/30 bg-muted/20 font-mono text-sm text-foreground leading-relaxed">
              {text || <span className="text-muted-foreground italic">(empty)</span>}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {stageData[activeStage].map((token, i) => (
                <motion.span
                  key={`${token}-${i}`}
                  initial={{ opacity:0, scale:0.6 }}
                  animate={{ opacity:1, scale:1 }}
                  transition={{ delay: i*0.025, type:"spring", stiffness:300, damping:20 }}
                  className="token-chip px-3 py-1.5 rounded-lg text-sm font-mono font-bold border"
                  style={{
                    background:`${active.color}12`,
                    borderColor:`${active.color}30`,
                    color: active.color,
                    boxShadow:`0 0 8px ${active.color}15`,
                  }}
                >
                  {token}
                </motion.span>
              ))}
              {stageData[activeStage].length === 0 && (
                <p className="text-sm text-muted-foreground italic">No tokens remaining</p>
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Removed stop words */}
      {removed.length > 0 && (
        <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}
          className="rounded-2xl border border-border/50 p-5"
          style={{ background:"hsla(220,22%,9%,0.7)" }}
        >
          <h3 className="text-sm font-bold text-foreground mb-3 flex items-center gap-2">
            <span>🚫</span> Removed Stop Words
          </h3>
          <div className="flex flex-wrap gap-2">
            {removed.map((w, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full text-xs font-mono text-muted-foreground/50 border border-border/30 line-through">
                {w}
              </span>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-3">These carry no sentiment signal and are filtered before classification.</p>
        </motion.div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { l:"Original Words",  v: text.split(/\s+/).filter(Boolean).length, c:"#a855f7" },
          { l:"All Tokens",      v: tokens.length,                             c:"#38bdf8" },
          { l:"After Filtering", v: cleaned.length,                            c:"#f59e0b" },
          { l:"Stems",           v: stemmed.length,                            c:"#10b981" },
        ].map((s, i) => (
          <motion.div key={s.l}
            initial={{ opacity:0, scale:0.85 }}
            animate={{ opacity:1, scale:1 }}
            transition={{ delay:0.3+i*0.05 }}
            className="rounded-xl p-4 text-center border hover-lift"
            style={{ background:`${s.c}08`, borderColor:`${s.c}20` }}
          >
            <motion.div className="text-2xl font-black" style={{ color:s.c }} key={s.v}
              initial={{ scale:1.4, opacity:0 }} animate={{ scale:1, opacity:1 }}
            >
              {s.v}
            </motion.div>
            <div className="text-[10px] text-muted-foreground mt-1 font-semibold">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
