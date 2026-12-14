import { Heading } from "./components/Heading";

import "./styles/theme.css";
import "./styles/global.css";
import { TimerIcon } from "lucide-react";

export function App() {
  console.log("oi");

  return (
    <>
      <Heading>
        Olá Mundo!
        <button>
          <TimerIcon />
        </button>
      </Heading>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Aenean eros arcu
        nec, tellus nunc velit ut arcu lacus vitae blandit ultricies enim.
        Consectetur duis rutrum sint eiusmod cursus, elit molestie do habitant
        interdum. Fusce lectus incididunt nisi exercitation accumsan lorem eros
        minim ex, elit vitae pellentesque ullamco. Reprehenderit ultricies id
        exercitation occaecat blandit curabitur, habitant tincidunt rutrum minim
        sapien lectus elementum. Tincidunt voluptate nisi anim eros magna enim
        potenti veniam arcu, aliquam molestie fugiat volutpat nec. Consequat
        massa sapien mauris vestibulum, interdum duis laborum volutpat aliquip
        sed vitae justo sed nisi. Eu ut arcu eros quisque enim, consequat aliqua
        nec nunc nec habitant vitae fermentum. Labore pellentesque augue massa
        tellus aenean purus officia sint, pharetra do reprehenderit.
      </p>
    </>
  );
}
