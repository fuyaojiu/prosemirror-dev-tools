import React, { MouseEventHandler } from "react";
import "@compiled/react";
declare function NodePicker(): JSX.Element;
declare const NodePickerTrigger: ({ children, isActive, onClick, }: {
    onClick: MouseEventHandler<HTMLButtonElement>;
    isActive: boolean;
    children?: React.ReactNode;
}) => JSX.Element;
export { NodePicker, NodePickerTrigger };
