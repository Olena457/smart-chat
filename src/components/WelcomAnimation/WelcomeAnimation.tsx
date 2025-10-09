
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Box } from "@mui/material";

const message =
  "I am here to find information. I do not generate code or images, but I await your questions!";
const TypingCursor: React.FC = () => {
  return (
    <Box
      component="span"
      sx={{
        display: "inline-block",
        width: "2px",
        height: "1em",
        backgroundColor: (theme) => theme.palette.text.primary,
        ml: "4px",
        animation: "blink-caret .75s step-end infinite",
        "@keyframes blink-caret": {
          "from, to": { backgroundColor: "transparent" },
          "50%": { backgroundColor: (theme) => theme.palette.text.primary },
        },
      }}
    />
  );
};

const TypewriterText: React.FC<{ fullText: string }> = ({ fullText }) => {
  const textRef = useRef<HTMLDivElement>(null);
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const textElement = textRef.current;
    if (!textElement) return;

    const textObject = { charIndex: 0 };
    const maxIndex = fullText.length;

    textElement.innerText = "";

    const typeTl = gsap.timeline({
      repeat: 0,
      onComplete: () => setShowCursor(true),
    });

    typeTl.to(textObject, {
      duration: maxIndex * 0.12,
      charIndex: maxIndex,
      roundProps: "charIndex",
      ease: "power1.inOut",
      onUpdate: () => {
        textElement.innerText = fullText.substring(0, textObject.charIndex);
      },
    });

    return () => {
      typeTl.kill();
      setShowCursor(false);
    };
  }, [fullText]);

  return (
    <Box sx={{ display: "inline" }}>
      <div ref={textRef} style={{ display: "inline" }} />
      {showCursor && <TypingCursor />}
    </Box>
  );
};

export const WelcomeAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const tl = gsap.timeline({
      onComplete: () => setIsAnimating(false),
      delay: 0.5,
    });

    const typingDuration = message.length * 0.12;
    const readingTime = 4;

    tl.fromTo(
      container,
      { opacity: 0, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
      }
    ).to(container, {
      opacity: 0,
      y: -10,
      duration: 0.8,
      delay: typingDuration + readingTime,
    });

    return () => {
      tl.kill();
    };
  }, []);

  if (!isAnimating) return null;

  return (
    <Box
      ref={containerRef}
      sx={{
        position: "fixed",
        top: "15%",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        textAlign: "center",
        fontWeight: 500,
        color: (theme) => theme.palette.text.primary,
        padding: "0 16px",
        opacity: 0,
        maxWidth: "750px",
                width: "90vw",
        fontSize: {
          xs: "1.25rem",
          sm: "1.4rem",
          md: "1.6rem",
        },
      }}
    >
      <Box sx={{ mb: 2 }}>Hello 👋 I'm Smart Chat</Box>
      <Box>
        <TypewriterText fullText={message} />
      </Box>
    </Box>
  );
};
// import { useEffect, useRef, useState } from "react";
// import gsap from "gsap";
// import { Box } from "@mui/material";

// const message =
// "I am here to find information. I do not generate code or images, but I await your questions!";
//  const HAS_SEEN_WELCOME_KEY = "hasSeenWelcomeAnimation";

// const TypingCursor: React.FC = () => {
//   return (
//     <Box
//       component="span"
//       sx={{
//         display: "inline-block",
//        width: '3px',
//         height: "1.2em",
//         backgroundColor: (theme) => theme.palette.text.primary,
//         ml: "4px",
//         animation: "blink-caret .75s step-end infinite",
//         "@keyframes blink-caret": {
//           "from, to": { backgroundColor: "transparent" },
//           "50%": { backgroundColor: (theme) => theme.palette.text.primary },
//         },
//       }}
//     />
//   );
// };

// const TypewriterText: React.FC<{ fullText: string }> = ({ fullText }) => {
//   const textRef = useRef<HTMLDivElement>(null);
//   const [showCursor, setShowCursor] = useState(true);

//   useEffect(() => {
//     const textElement = textRef.current;
//     if (!textElement) return;

//     const textObject = { charIndex: 0 };
//     const maxIndex = fullText.length;

//     textElement.innerText = "";

//     const typeTl = gsap.timeline({
//       repeat: 0,
//       onComplete: () => setShowCursor(true),
//     });

//     typeTl.to(textObject, {
//       duration: maxIndex * 0.12,
//       charIndex: maxIndex,
//       roundProps: "charIndex",
//       ease: "power1.inOut",
//       onUpdate: () => {
//         textElement.innerText = fullText.substring(0, textObject.charIndex);
//       },
//     });

//     return () => {
//       typeTl.kill();
//       setShowCursor(false);
//     };
//   }, [fullText]);

//   return (
//     <Box sx={{ display: "inline" }}>
//       <div ref={textRef} style={{ display: "inline" }} />
//       {showCursor && <TypingCursor />}
//     </Box>
//   );
// };

// export const WelcomeAnimation = () => {
//   const containerRef = useRef<HTMLDivElement>(null); 
//   const [isAnimating, setIsAnimating] = useState(
//     typeof window !== "undefined"
//       ? localStorage.getItem(HAS_SEEN_WELCOME_KEY) !== "true"
//       : false
//   );

//   useEffect(() => {
//     if (!isAnimating) return;

//     const container = containerRef.current;
//     if (!container) return;

//     const tl = gsap.timeline({
//       onComplete: () => {
//         localStorage.setItem(HAS_SEEN_WELCOME_KEY, "true");
//         setIsAnimating(false);
//       },
//       delay: 0.5,
//     });

//     const typingDuration = message.length * 0.12;
//     const readingTime = 4;

//     tl.fromTo(
//       container,
//       { opacity: 0, y: 10 },
//       {
//         opacity: 1,
//         y: 0,
//         duration: 0.8,
//         ease: "power2.out",
//       }
//     ).to(container, {
//       opacity: 0,
//       y: -10,
//       duration: 0.8,
//       delay: typingDuration + readingTime,
//     });

//     return () => {
//       tl.kill();
//     };
//   }, [isAnimating]);

//   if (!isAnimating) return null;

//   return (
//     <Box
//       ref={containerRef}
//       sx={{
//         position: "fixed",
//         top: "15%",
//         left: "50%",
//         transform: "translateX(-50%)",
//         zIndex: 9999,
//         textAlign: "center",
//         maxWidth: "750px",
//         width: "90vw",
//         fontSize: {
//           xs: "1.25rem",
//           sm: "1.4rem",
//           md: "1.6rem",
//         },
//         fontWeight: 500,
//         color: (theme) => theme.palette.text.secondary,
//         padding: "0 16px",
//         opacity: 0,
//       }}
//     >
//       <Box sx={{ mb: 2 }}>Hello 👋 I'm Smart Chat</Box>
//       <TypewriterText fullText={message} />
//     </Box>
//   );
// };