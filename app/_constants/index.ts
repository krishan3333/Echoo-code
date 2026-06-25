import type { BeforeMount } from "@monaco-editor/react";

export const LANGUAGE_CONFIG: Record<
  string,
  {
    id: string;
    label: string;
    logoPath: string;
    monacoLanguage: string;
    defaultCode: string;
    pistonRuntime: { language: string; version: string };
  }
> = {
  javascript: {
    id: "javascript",
    label: "JavaScript",
    logoPath: "/javascript.png",
    monacoLanguage: "javascript",
    defaultCode: `// JavaScript Example
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const squares = numbers.map(n => n * n);
const evenSquares = squares.filter(n => n % 2 === 0);
const sum = evenSquares.reduce((acc, n) => acc + n, 0);
console.log("Squares:", squares);
console.log("Even squares:", evenSquares);
console.log("Sum of even squares:", sum);`,
    pistonRuntime: { language: "javascript", version: "18.15.0" },
  },
  typescript: {
    id: "typescript",
    label: "TypeScript",
    logoPath: "/typescript.png",
    monacoLanguage: "typescript",
    defaultCode: `// TypeScript Example
const numbers: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const squares: number[] = numbers.map((n: number): number => n * n);
const evenSquares: number[] = squares.filter((n: number): boolean => n % 2 === 0);
const sum: number = evenSquares.reduce((acc: number, n: number): number => acc + n, 0);
console.log("Squares:", squares);
console.log("Even squares:", evenSquares);
console.log("Sum of even squares:", sum);`,
    pistonRuntime: { language: "typescript", version: "5.0.3" },
  },
  python: {
    id: "python",
    label: "Python",
    logoPath: "/python.png",
    monacoLanguage: "python",
    defaultCode: `# Python Example
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
squares = [n ** 2 for n in numbers]
even_squares = [n for n in squares if n % 2 == 0]
total = sum(even_squares)
print("Squares:", squares)
print("Even squares:", even_squares)
print("Sum of even squares:", total)`,
    pistonRuntime: { language: "python3", version: "3.10.0" },
  },
  java: {
    id: "java",
    label: "Java",
    logoPath: "/java.png",
    monacoLanguage: "java",
    defaultCode: `import java.util.Arrays;
import java.util.stream.IntStream;

public class Main {
    public static void main(String[] args) {
        int[] numbers = IntStream.rangeClosed(1, 10).toArray();
        int[] squares = Arrays.stream(numbers).map(n -> n * n).toArray();
        int[] evenSquares = Arrays.stream(squares).filter(n -> n % 2 == 0).toArray();
        int sum = Arrays.stream(evenSquares).sum();
        System.out.println("Squares: " + Arrays.toString(squares));
        System.out.println("Even squares: " + Arrays.toString(evenSquares));
        System.out.println("Sum of even squares: " + sum);
    }
}`,
    pistonRuntime: { language: "java", version: "15.0.2" },
  },
  go: {
    id: "go",
    label: "Go",
    logoPath: "/go.png",
    monacoLanguage: "go",
    defaultCode: `package main

import "fmt"

func main() {
    numbers := []int{1, 2, 3, 4, 5, 6, 7, 8, 9, 10}
    squares := make([]int, len(numbers))
    for i, n := range numbers {
        squares[i] = n * n
    }
    var evenSquares []int
    for _, n := range squares {
        if n%2 == 0 {
            evenSquares = append(evenSquares, n)
        }
    }
    sum := 0
    for _, n := range evenSquares {
        sum += n
    }
    fmt.Println("Squares:", squares)
    fmt.Println("Even squares:", evenSquares)
    fmt.Println("Sum of even squares:", sum)
}`,
    pistonRuntime: { language: "go", version: "1.16.2" },
  },
  rust: {
    id: "rust",
    label: "Rust",
    logoPath: "/rust.png",
    monacoLanguage: "rust",
    defaultCode: `fn main() {
    let numbers: Vec<i32> = (1..=10).collect();
    let squares: Vec<i32> = numbers.iter().map(|&n| n * n).collect();
    let even_squares: Vec<i32> = squares.iter().filter(|&&n| n % 2 == 0).cloned().collect();
    let sum: i32 = even_squares.iter().sum();
    println!("Squares: {:?}", squares);
    println!("Even squares: {:?}", even_squares);
    println!("Sum of even squares: {}", sum);
}`,
    pistonRuntime: { language: "rust", version: "1.68.2" },
  },
  cpp: {
    id: "cpp",
    label: "C++",
    logoPath: "/cpp.png",
    monacoLanguage: "cpp",
    defaultCode: `#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>

int main() {
    std::vector<int> numbers = {1,2,3,4,5,6,7,8,9,10};
    std::vector<int> squares;
    for (int n : numbers) squares.push_back(n * n);

    std::vector<int> evenSquares;
    std::copy_if(squares.begin(), squares.end(),
        std::back_inserter(evenSquares), [](int n){ return n % 2 == 0; });

    int sum = std::accumulate(evenSquares.begin(), evenSquares.end(), 0);
    std::cout << "Sum of even squares: " << sum << std::endl;
    return 0;
}`,
    pistonRuntime: { language: "c++", version: "10.2.0" },
  },
  csharp: {
    id: "csharp",
    label: "C#",
    logoPath: "/csharp.png",
    monacoLanguage: "csharp",
    defaultCode: `using System;
using System.Linq;

class Program {
    static void Main() {
        var numbers = Enumerable.Range(1, 10).ToArray();
        var squares = numbers.Select(n => n * n).ToArray();
        var evenSquares = squares.Where(n => n % 2 == 0).ToArray();
        var sum = evenSquares.Sum();
        Console.WriteLine("Squares: " + string.Join(", ", squares));
        Console.WriteLine("Even squares: " + string.Join(", ", evenSquares));
        Console.WriteLine("Sum of even squares: " + sum);
    }
}`,
    pistonRuntime: { language: "csharp", version: "6.12.0.182" },
  },
  ruby: {
    id: "ruby",
    label: "Ruby",
    logoPath: "/ruby.png",
    monacoLanguage: "ruby",
    defaultCode: `# Ruby Example
numbers = (1..10).to_a
squares = numbers.map { |n| n ** 2 }
even_squares = squares.select { |n| n.even? }
total = even_squares.sum
puts "Squares: #{squares}"
puts "Even squares: #{even_squares}"
puts "Sum of even squares: #{total}"`,
    pistonRuntime: { language: "ruby", version: "3.0.1" },
  },
  swift: {
    id: "swift",
    label: "Swift",
    logoPath: "/swift.png",
    monacoLanguage: "swift",
    defaultCode: `// Swift Example
let numbers = Array(1...10)
let squares = numbers.map { $0 * $0 }
let evenSquares = squares.filter { $0 % 2 == 0 }
let sum = evenSquares.reduce(0, +)
print("Squares:", squares)
print("Even squares:", evenSquares)
print("Sum of even squares:", sum)`,
    pistonRuntime: { language: "swift", version: "5.3.3" },
  },
};

export const THEMES = [
  { id: "vs-dark", label: "VS Dark", color: "#1e1e1e" },
  { id: "vs-light", label: "VS Light", color: "#ffffff" },
  { id: "github-dark", label: "GitHub Dark", color: "#0d1117" },
  { id: "monokai", label: "Monokai", color: "#272822" },
  { id: "solarized-dark", label: "Solarized Dark", color: "#002b36" },
];

export const LANG_COLORS: Record<string, string> = {
  javascript: "#f7df1e",
  typescript: "#3178c6",
  python: "#3776ab",
  java: "#ed8b00",
  go: "#00add8",
  rust: "#ce4a00",
  cpp: "#004482",
  csharp: "#239120",
  ruby: "#cc342d",
  swift: "#fa7343",
};

export const defineMonacoThemes: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("github-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "6e7681" },
      { token: "string", foreground: "a5d6ff" },
      { token: "keyword", foreground: "ff7b72" },
      { token: "number", foreground: "79c0ff" },
      { token: "type", foreground: "ffa657" },
      { token: "class", foreground: "ffa657" },
      { token: "function", foreground: "d2a8ff" },
      { token: "variable", foreground: "ffa657" },
      { token: "operator", foreground: "ff7b72" },
    ],
    colors: {
      "editor.background": "#0d1117",
      "editor.foreground": "#c9d1d9",
      "editor.lineHighlightBackground": "#161b22",
      "editorLineNumber.foreground": "#8b949e",
      "editorLineNumber.activeForeground": "#c9d1d9",
      "editor.selectionBackground": "#264f78",
    },
  });

  monaco.editor.defineTheme("monokai", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "88846f" },
      { token: "string", foreground: "e6db74" },
      { token: "keyword", foreground: "f92672" },
      { token: "number", foreground: "ae81ff" },
      { token: "type", foreground: "66d9e8" },
      { token: "class", foreground: "a6e22e" },
      { token: "function", foreground: "a6e22e" },
      { token: "variable", foreground: "f8f8f2" },
      { token: "operator", foreground: "f92672" },
    ],
    colors: {
      "editor.background": "#272822",
      "editor.foreground": "#f8f8f2",
      "editor.lineHighlightBackground": "#3e3d32",
      "editorLineNumber.foreground": "#90908a",
      "editorLineNumber.activeForeground": "#c9c9c3",
      "editor.selectionBackground": "#49483e",
    },
  });

  monaco.editor.defineTheme("solarized-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "586e75" },
      { token: "string", foreground: "2aa198" },
      { token: "keyword", foreground: "859900" },
      { token: "number", foreground: "d33682" },
      { token: "type", foreground: "b58900" },
      { token: "class", foreground: "268bd2" },
      { token: "function", foreground: "268bd2" },
      { token: "variable", foreground: "839496" },
      { token: "operator", foreground: "93a1a1" },
    ],
    colors: {
      "editor.background": "#002b36",
      "editor.foreground": "#839496",
      "editor.lineHighlightBackground": "#073642",
      "editorLineNumber.foreground": "#657b83",
      "editorLineNumber.activeForeground": "#839496",
      "editor.selectionBackground": "#073642",
    },
  });
};
