import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";

interface CodeBlockProps {
    language: string;
    code: string;
    livable?: boolean;
}

export function CodeBlock({ language, code, livable }: CodeBlockProps) {
    const [showLive, setShowLive] = useState(false);
    const [editableCode, setEditableCode] = useState(code);
    const [copied, setCopied] = useState(false);

    function copy() {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1200);
        }).catch(() => {});
    }

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-sm text-zinc-400">{language}</span>
                <div className="flex items-center gap-2">
                    <button className="kbd" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
                    {livable && (
                        <button className="kbd" onClick={() => setShowLive((v) => !v)}>
                            {showLive ? "Hide Live" : "Live Code"}
                        </button>
                    )}
                </div>
            </div>
            {showLive ? (
                <div className="grid md:grid-cols-2 gap-4">
                    <textarea
                        value={editableCode}
                        onChange={(e) => setEditableCode(e.target.value)}
                        className="min-h-[260px] rounded-md border border-zinc-700 bg-black/60 p-3 font-mono text-sm text-zinc-100"
                    />
                    <iframe
                        title="live-preview"
                        className="min-h-[260px] w-full rounded-md border border-zinc-700 bg-white"
                        srcDoc={`<!doctype html><html><head><style>body{font-family:system-ui;padding:12px}</style></head><body><script type=module>try{${editableCode}}catch(e){document.body.innerText=String(e)}</script></body></html>`}
                    />
                </div>
            ) : (
                <SyntaxHighlighter language={language} style={vscDarkPlus} customStyle={{ borderRadius: 8, background: "#0b0b0b" }}>
                    {code.trim()}
                </SyntaxHighlighter>
            )}
        </div>
    );
}
