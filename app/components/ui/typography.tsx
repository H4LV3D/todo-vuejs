import React from "react";
import { cn } from "@/lib/utils";

export interface HeadingProps
  extends React.InputHTMLAttributes<HTMLHeadingElement> {
  children?: React.ReactNode;
}

const Heading1 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h1
        className={cn(
          "text-3xl font-semibold text-black dark:text-white",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h1>
    );
  }
);
Heading1.displayName = "Heading1";

const Heading2 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h2
        className={cn(
          "text-[26px] font-semibold text-black dark:text-neutral-100",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h2>
    );
  }
);
Heading2.displayName = "Heading2";

const Heading3 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h3
        className={cn(
          "text-2xl font-bold text-neutral-900 dark:text-neutral-200",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h3>
    );
  }
);
Heading3.displayName = "Heading3";

const Heading4 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h4
        className={cn(
          "text-xl font-semibold text-neutral-800 dark:text-neutral-200 ",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h4>
    );
  }
);
Heading4.displayName = "Heading4";

const Heading5 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h5
        className={cn(
          "text-lg font-semibold text-black dark:text-neutral-300",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h5>
    );
  }
);
Heading5.displayName = "Heading5";

const Heading6 = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <h6
        className={cn(
          "text-base font-[500] text-black dark:text-neutral-300 ",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </h6>
    );
  }
);
Heading6.displayName = "Heading6";

export interface BodyProps
  extends React.InputHTMLAttributes<HTMLParagraphElement> {
  children?: React.ReactNode;
}

const Body1 = React.forwardRef<HTMLParagraphElement, BodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        className={cn(
          "text-base text-neutral-700 dark:text-neutral-400 ",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Body1.displayName = "Body1";

const Body2 = React.forwardRef<HTMLParagraphElement, BodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        className={cn(
          "text-base text-neutral-700 dark:text-neutral-400 ",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Body2.displayName = "Body2";

const Body3 = React.forwardRef<HTMLParagraphElement, BodyProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <p
        className={cn(
          "text-sm lg:leading-[22px] text-neutral-600 dark:text-neutral-400 ",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </p>
    );
  }
);
Body3.displayName = "Body3";

export interface ContentProps
  extends React.InputHTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
}

export {
  Heading1,
  Heading2,
  Heading3,
  Heading4,
  Heading5,
  Heading6,
  Body1,
  Body2,
  Body3,
};
