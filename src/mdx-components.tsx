import type { MDXComponents } from "mdx/types";
// 📍 1. common 폴더의 index.ts에 등록된 모든 부품을 가져옵니다.
import * as Common from "./components/common";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    // 📍 2. Common 안에 묶여있는 모든 부품(StandardCalculator 등)을 뿌려줍니다.
    ...Common,
    ...components,
  };
}
