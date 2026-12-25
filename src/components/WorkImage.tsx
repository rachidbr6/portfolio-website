import { useState } from "react";
import { MdOutlineSlideshow } from "react-icons/md";

interface Props {
  image: string;
  alt?: string;
  video?: string;
  /** Opens the project pop-up. */
  onOpen: () => void;
}

const WorkImage = (props: Props) => {
  const [isVideo, setIsVideo] = useState(false);
  const [video, setVideo] = useState("");

  const handleMouseEnter = async () => {
    if (props.video) {
      setIsVideo(true);
      const response = await fetch(`/video/${props.video}`);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      setVideo((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return blobUrl;
      });
    }
  };

  const handleMouseLeave = () => {
    setIsVideo(false);
    setVideo((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return "";
    });
  };

  return (
    <div className="work-image">
      <button
        type="button"
        className="work-image-in"
        onClick={props.onOpen}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={props.alt ? `View project: ${props.alt}` : "View project"}
        aria-haspopup="dialog"
        data-cursor="disable"
      >
        <span className="work-link" aria-hidden="true">
          <MdOutlineSlideshow />
          View project
        </span>
        <img src={props.image} alt={props.alt} loading="lazy" decoding="async" />
        {isVideo && <video src={video} autoPlay muted playsInline loop></video>}
      </button>
    </div>
  );
};

export default WorkImage;
