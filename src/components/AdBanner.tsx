import React from 'react';

export default function AdBanner() {
  const iframeHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <style>
          html, body {
            margin: 0;
            padding: 0;
            width: 320px;
            height: 50px;
            overflow: hidden;
            background: transparent;
            display: flex;
            justify-content: center;
            align-items: center;
          }
        </style>
      </head>
      <body>
        <script type="text/javascript">
          window.atOptions = {
            'key': '1e537dd42dadd4bf849fe39220e9c59f',
            'format': 'iframe',
            'height': 50,
            'width': 320,
            'params': {}
          };
        </script>
        <script type="text/javascript" src="https://www.highperformanceformat.com/1e537dd42dadd4bf849fe39220e9c59f/invoke.js"></script>
      </body>
    </html>
  `;

  return (
    <div id="ad_banner_container" className="flex flex-col items-center justify-center py-3 bg-slate-950/60 border-t border-slate-900/50 z-10 relative">
      <div className="text-[9px] font-mono text-slate-500 tracking-widest uppercase mb-1">ADVERTISEMENT</div>
      <div 
        className="w-[320px] h-[50px] bg-slate-900/20 rounded border border-slate-800/30 flex items-center justify-center overflow-hidden"
        style={{ width: '320px', height: '50px' }}
      >
        <iframe
          title="Ad Advertisement"
          srcDoc={iframeHtml}
          width="320"
          height="50"
          scrolling="no"
          frameBorder="0"
          className="border-0 overflow-hidden w-[320px] h-[50px]"
          style={{ border: 'none', overflow: 'hidden' }}
        />
      </div>
    </div>
  );
}

