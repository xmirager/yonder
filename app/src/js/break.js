/* The window is transparent: before anything loads you simply see your desktop,
   which lets the break "grow" out of the real screen and melt back into it. */
html, body { background: transparent; overflow: hidden; }
body {
  color: #fff;
  --ease: cubic-bezier(.22, .8, .2, 1);
  transition: opacity .4s ease;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI Variable Display", "Segoe UI", Inter, system-ui, "Microsoft YaHei UI", "PingFang SC", "Hiragino Sans", "Yu Gothic UI", "Noto Sans CJK SC", "Noto Sans CJK JP", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
body.gone { opacity: 0; }

#backdrop, #split, #canvas, #image, #texture, #blur { position: fixed; inset: 0; }
#canvas { width: 100%; height: 100%; display: block; }
#backdrop { background: #111; opacity: 0; transition: opacity .9s ease; }
body.open #backdrop { opacity: 1; }
body.closing #backdrop { opacity: 0; transition-duration: .7s; }
#image { background-size: cover; background-position: center; display: none; }
#image.on { display: block; }
#image.on::after { content: ""; position: absolute; inset: 0; background: rgba(0, 0, 0, 0.35); }

/* -------------------------------------------------------- blurred desktop */
#blur {
  inset: -160px; padding: 160px;
  background-repeat: no-repeat;
  background-origin: content-box, border-box;
  background-size: 100% 100%, 100% 100%;
  filter: blur(0) brightness(1) saturate(1);
  transform: scale(1);
  transition: filter 1.1s var(--ease), transform 1.1s var(--ease);
}
#blur::after { content: ""; position: absolute; inset: 0; background: rgba(8, 10, 24, 0); transition: background 1.1s var(--ease); }
body.open #blur { filter: blur(42px) brightness(.78) saturate(1.35); transform: scale(1.08); }
body.open #blur::after { background: rgba(8, 10, 24, 0.18); }
body.closing #blur { filter: blur(0) brightness(1) saturate(1); transform: scale(1); transition-duration: .85s; }
body.closing #blur::after { background: rgba(8, 10, 24, 0); }

/* ------------------------------------------------------------- split mode */
#split .half {
  position: fixed; left: 0; right: 0; height: 50%;
  background-size: 100% 200%; background-repeat: no-repeat;
  transition: transform 1s cubic-bezier(.7, 0, .2, 1), box-shadow 1s ease;
  box-shadow: 0 0 40px rgba(0, 0, 0, 0.45);
  will-change: transform;
}
#split .top { top: 0; background-position: top center; }
#split .bottom { bottom: 0; background-position: bottom center; }
body.open #split .top { transform: translateY(-68%); }
body.open #split .bottom { transform: translateY(68%); }
body.closing #split .top, body.closing #split .bottom { transform: none; box-shadow: 0 0 0 rgba(0, 0, 0, 0); }
#texture::after { content: ""; position: absolute; inset: 0; background: radial-gradient(60% 40% at 50% 50%, rgba(6, 18, 21, .55), rgba(6, 18, 21, .15) 70%, transparent); }

/* ---------------------------------------------------------------- content */
.stagger { opacity: 0; transform: translateY(14px); filter: blur(6px);
  transition: opacity .7s var(--ease), transform .8s var(--ease), filter .7s var(--ease); }
body.open .stagger { opacity: 1; transform: none; filter: blur(0); }
body.open .s1 { transition-delay: .35s; } body.open .s2 { transition-delay: .5s; }
body.open .s3 { transition-delay: .62s; } body.open .s4 { transition-delay: .74s; }
body.open .s5 { transition-delay: .9s; }
body.closing .stagger { opacity: 0; transform: translateY(-8px); filter: blur(6px); transition-delay: 0s; transition-duration: .4s; }

/* 彻底隐藏那三行文字，且绝对不占用任何空间 */
.kind, .title, .sub {
  display: none !important;
}

/* 顶部时钟：字号增加10px，纯白不透明 */
#clock {
  position: fixed; top: 40px; left: 0; right: 0; text-align: center;
  font-size: clamp(44px, 4.6vw, 56px); 
  font-weight: 650; 
  letter-spacing: .01em;
  font-variant-numeric: tabular-nums;
  opacity: 1; 
  display: flex; justify-content: center; align-items: center;
}

/* 中央内容区：绝对完美居中 */
#content {
  position: fixed; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; gap: 0; 
  transform: translateY(-20px); /* 视觉微调居中 */
  text-shadow: 0 1px 18px rgba(0, 0, 0, 0.28);
}

/* 进度条：加粗到6px，加长到180px */
.progress { 
  width: 180px; height: 6px; border-radius: 6px; background: rgba(255, 255, 255, .22); 
  margin: 0 0 28px 0; 
  overflow: hidden; 
}
.progress i { 
  display: block; height: 100%; width: 100%; background: #fff; border-radius: inherit;
  transform-origin: left; transform: scaleX(0); transition: transform 1s linear; 
}

/* 倒计时：字号增加10px，纯白 */
.time {
  display: flex; 
  font-size: clamp(44px, 4.6vw, 56px); 
  font-weight: 650; letter-spacing: .01em;
  font-variant-numeric: tabular-nums; height: 1.15em; line-height: 1.15em; overflow: hidden;
  color: #fff;
  margin: 0;
}
.time .col { display: inline-block; height: 1.15em; overflow: hidden; }
.time .reel { display: flex; flex-direction: column; transition: transform .55s cubic-bezier(.3, 1.4, .5, 1); }
.time .reel span { height: 1.15em; }
.time .sep { opacity: .85; padding: 0 .04em; }

/* 底部按钮区 */
#foot {
  position: fixed; left: 0; right: 0; bottom: 48px;
  display: flex; flex-direction: column; align-items: center; gap: 12px;
}
body.secondary #foot { display: none; }
.actions { display: flex; gap: 10px; }
.pill {
  display: inline-flex; align-items: center; gap: 7px;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(16px) saturate(1.4);
  color: #fff; padding: 9px 18px 9px 14px; border-radius: 999px;
  font-weight: 600; font-size: 13px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .25), 0 6px 20px rgba(0, 0, 0, .12);
  transition: background .2s, opacity .2s, transform .12s var(--ease);
}
.pill .ic { display: inline-flex; }
.pill.hold-fill { position: relative; overflow: hidden; -webkit-user-select: none; user-select: none; }
.pill.hold-fill > * { position: relative; }
.pill.hold-fill::before {
  content: ""; position: absolute; inset: 0; background: rgba(255, 255, 255, .42);
  transform: scaleX(0); transform-origin: left; transition: transform .25s ease-out;
}
.pill.hold-fill.holding::before { transform: scaleX(1); transition: transform var(--hold-ms, 2s) linear; }
.pill:hover { background: rgba(255, 255, 255, 0.24); }
.pill:active { transform: scale(.96); }
.pill:disabled { opacity: .5; cursor: not-allowed; }
.hint { font-size: 11.5px; opacity: .6; min-height: 16px; display: flex; align-items: center; gap: 5px; }
kbd { font: 600 10.5px/1 inherit; padding: 2px 5px; border-radius: 4px; background: rgba(255, 255, 255, .18); border: 1px solid rgba(255, 255, 255, .2); }

/* ----------------------------------------------------------- gentle mode */
#veil { position: fixed; inset: 0; background: rgba(6, 14, 18, 0); transition: background 1s ease; }
body.open #veil { background: rgba(6, 14, 18, .45); }
body.closing #veil { background: rgba(6, 14, 18, 0); transition-duration: .7s; }
body.gentle #clock { display: none; }
body.gentle #content {
  inset: auto; left: 50%; top: 50%; translate: -50% -50%;
  width: min(420px, 86vw); padding: 26px 30px 22px; border-radius: 22px;
  background: rgba(10, 24, 30, .72); border: 1px solid rgba(255, 255, 255, .14);
  box-shadow: 0 20px 60px rgba(0, 0, 0, .35); backdrop-filter: blur(18px) saturate(1.3);
  transform: none; /* 覆盖之前的Y轴偏移 */
}
body.gentle .title { font-size: clamp(20px, 2.2vw, 26px); }
body.gentle .sub { font-size: 13.5px; }
body.gentle .progress { margin: 12px 0 8px; }
body.gentle .time { font-size: 30px; }
body.gentle .actions { display: none; }
body.gentle #foot { bottom: auto; top: calc(50% + 130px); }
body.gentle #foot .hint { background: rgba(10, 24, 30, .6); padding: 6px 12px; border-radius: 999px; opacity: .85; }

@media (prefers-reduced-motion: reduce) {
  .stagger, #blur, #split .half, .time .reel, #backdrop { transition-duration: .01s !important; transition-delay: 0s !important; }
}
