import Vector from "./Vector/Vector.jsx";
import Vector2 from "./Vector2/Vector2.jsx";

// figma node: 248:3552 (FRAME) "Tatch-Logo-Primary 1"
export default function TatchLogoPrimary1() {
  return (
    <div data-name="Tatch-Logo-Primary 1" style={{
      position: "relative",
      width: 182.203,
      height: 185.003,
      overflow: "hidden",
      borderRadius: 5,
      border: "1px dashed rgb(151,71,255)",
    }}>
      <div data-name="Property 1=Black" style={{
        position: "absolute",
        left: 32,
        top: 17,
        width: 118.203,
        height: 44.501,
        overflow: "hidden",
        display: "flex",
        flexDirection: "row",
        gap: 9,
        alignItems: "center",
      }}>
        <svg width={23.709} height={44.501} viewBox="0 0 23.709 44.501" fill="currentColor" style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 23.709,
          height: 44.501,
          background: "linear-gradient(rgb(0,187,255) 0%, rgb(117,51,255) 50%, rgb(255,64,245) 100%)",
        }}>
          <path d="M 4.524 21.108 L 0 21.108 L 0 12.133 L 4.566 12.133 L 4.566 6.274 L 16.923 0 L 16.923 12.133 L 23.709 12.133 L 23.709 21.108 L 3.77 21.108 M 5.823 23.393 L 23.709 23.393 L 23.709 32.368 L 19.143 32.368 L 19.143 38.227 L 6.786 44.501 L 6.786 32.368 L 0 32.368 L 0 23.393 L 6.786 23.393" fillRule="nonzero" />
        </svg>
        <div style={{
          position: "absolute",
          left: 32.709,
          top: 11.115,
          width: 85.494,
          height: 22.271,
          overflow: "hidden",
        }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Vector key={i} />
          ))} {/* 5× → /Components/SMALL-Icons-and-Logos/TatchLogoPrimary1/Vector/Vector.jsx */}
        </div>
      </div>
      <div data-name="Property 1=White" style={{
        position: "absolute",
        left: 32,
        top: 108.501,
        width: 118.203,
        height: 44.501,
        overflow: "hidden",
        display: "flex",
        flexDirection: "row",
        gap: 9,
        alignItems: "center",
      }}>
        <svg width={23.709} height={44.501} viewBox="0 0 23.709 44.501" fill="currentColor" style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 23.709,
          height: 44.501,
          background: "linear-gradient(rgb(0,187,255) 0%, rgb(117,51,255) 50%, rgb(255,64,245) 100%)",
        }}>
          <path d="M 4.524 21.108 L 0 21.108 L 0 12.133 L 4.566 12.133 L 4.566 6.274 L 16.923 0 L 16.923 12.133 L 23.709 12.133 L 23.709 21.108 L 3.77 21.108 M 5.823 23.393 L 23.709 23.393 L 23.709 32.368 L 19.143 32.368 L 19.143 38.227 L 6.786 44.501 L 6.786 32.368 L 0 32.368 L 0 23.393 L 6.786 23.393" fillRule="nonzero" />
        </svg>
        <div style={{
          position: "absolute",
          left: 32.709,
          top: 11.115,
          width: 85.494,
          height: 22.271,
          overflow: "hidden",
        }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Vector2 key={i} />
          ))} {/* 5× → /Components/SMALL-Icons-and-Logos/TatchLogoPrimary1/Vector2/Vector2.jsx */}
        </div>
      </div>
    </div>
  );
}
