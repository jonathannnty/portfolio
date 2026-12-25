import Drawing from "./drawing";

/** Thought bubbles drifting up beside a notebook and pencil that rock gently. */
export default function BlogIllustration() {
  return (
    <div className="relative aspect-[350/168] w-87.5 max-w-full lg:-ml-7.5">
      <Drawing
        name="Thoughts"
        alt="Thought bubbles"
        width={170}
        height={137}
        eager
        className="absolute top-[10.7%] left-0 w-[48.6%]"
        sway={{ "--move": "0 -16px", "--move-time": "4.2s", "--grow": "1.07", "--grow-time": "5s" }}
      />
      <Drawing
        name="PencilNotes"
        alt="Pencil and notebook"
        width={170}
        height={152}
        eager
        className="absolute top-0 right-0 w-[48.6%]"
        sway={{ "--move": "0 -3px", "--move-time": "2.2s", "--tilt": "2.5deg" }}
      />
    </div>
  );
}
