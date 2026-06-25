import { NextRequest, NextResponse } from "next/server";

const WANDBOX_URL = "https://wandbox.org/api/compile.json";
const WANDBOX_LIST_URL = "https://wandbox.org/api/list.json";

// Keywords to match Piston language names against Wandbox compiler names
const LANGUAGE_KEYWORDS: Record<string, string[]> = {
  javascript: ["nodejs"],
  typescript: ["typescript"],
  python3: ["cpython-3"],
  java: ["openjdk"],
  go: ["go-"],
  rust: ["rust-"],
  "c++": ["gcc-"],
  csharp: ["mono-"],
  ruby: ["ruby-"],
  swift: ["swift-"],
};

let compilerCache: { name: string }[] | null = null;

async function getCompiler(language: string): Promise<string | null> {
  const keywords = LANGUAGE_KEYWORDS[language];
  if (!keywords) return null;

  if (!compilerCache) {
    const res = await fetch(WANDBOX_LIST_URL);
    compilerCache = await res.json();
  }

  for (const keyword of keywords) {
    const matches = compilerCache!.filter((c) => c.name.startsWith(keyword));
    if (matches.length > 0) {
      // Use the last entry — Wandbox sorts oldest-first so last = newest
      return matches[matches.length - 1].name;
    }
  }
  return null;
}

export async function POST(request: NextRequest) {
  const { language, files } = await request.json();
  const code: string = files?.[0]?.content ?? "";

  const compiler = await getCompiler(language);
  if (!compiler) {
    const err = `Unsupported language: ${language}`;
    return NextResponse.json(
      { run: { output: "", stderr: err } },
      { status: 400 }
    );
  }

  const response = await fetch(WANDBOX_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ compiler, code, stdin: "" }),
  });

  if (!response.ok) {
    const err = `Execution service error: ${response.status}`;
    return NextResponse.json({ run: { output: "", stderr: err } });
  }

  const data = await response.json();

  // Wandbox response fields:
  //   compiler_error / compiler_message — compile-time failures
  //   program_output                    — stdout
  //   program_error                     — stderr / runtime errors

  const compileErr: string =
    data.compiler_error || data.compiler_message || "";
  const stdout: string = data.program_output || "";
  const stderr: string = data.program_error || "";

  if (compileErr && !stdout && !stderr) {
    return NextResponse.json({ compile: { output: compileErr } });
  }

  return NextResponse.json({
    run: { output: stdout || compileErr, stderr },
  });
}
