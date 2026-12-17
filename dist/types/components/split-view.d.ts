import React from "react";
export declare const SplitView: ({ children, testId, }: {
    testId?: string;
    children: React.ReactNode;
}) => JSX.Element;
type SplitViewColProps = {
    grow?: boolean;
    maxWidth?: number;
    minWidth?: number;
    noPaddings?: boolean;
    sep?: boolean;
    children: React.ReactNode;
};
export declare const SplitViewCol: ({ children, sep, grow, noPaddings, minWidth, maxWidth, }: SplitViewColProps) => JSX.Element;
export {};
