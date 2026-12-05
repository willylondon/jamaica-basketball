import { createElement } from "react";
import * as runtime from "react/jsx-runtime";

const getMDXComponent = (code: string) => {
    const fn = new Function(code);
    return fn({ ...runtime }).default;
};

interface MDXProps {
    code: string;
    components?: Record<string, React.ComponentType>;
}

export function MDXContent({ code, components }: MDXProps) {
    const Component = getMDXComponent(code);
    return createElement(Component, { components });
}
