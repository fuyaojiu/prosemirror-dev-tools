import React, { MouseEventHandler } from "react";
declare const Heading: ({ children }: {
    children: React.ReactNode;
}) => JSX.Element;
declare const HeadingWithButton: ({ children }: {
    children: React.ReactNode;
}) => JSX.Element;
declare const HeadingButton: ({ children, onClick, }: {
    onClick: MouseEventHandler<HTMLButtonElement>;
    children: React.ReactNode;
}) => JSX.Element;
export { Heading, HeadingWithButton, HeadingButton };
