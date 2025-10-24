import toprock from './assets/toprock.jpg';
import footwork from './assets/footwork.jpg';
import powermove from './assets/power-move.gif';
import freeze from './assets/freeze.jpg';

export interface Example {
  title: string;
  description: string;
  video: string;
}

export const data = [
    {
        image: toprock,
        title: "toprock",
        description: `Toprock represents the introduction of the dancer. It shows the dancer’s style and rhythm, and how they express their energy and flavor.`
    },
    {
        image: footwork,
        title: "footwork",
        description: `Footwork is the main vocabulary of breaking — the core part of the dance. It’s where dancers can be unique, showing their musicality, originality, complexity, and flow through countless variations.`
    },
    {
        image: powermove,
        title: "powermove",
        description: `Power Moves represent all the acrobatic and dynamic movements a dancer can perform. They rely on strength, speed, flexibility, and momentum to create impressive rotating or explosive moves.`
    },
    {
        image: freeze,
        title: "freeze",
        description: `A Freeze represents how the dancer stops their movement. Freezes can be used to mark the music, end a round or sequence, or be inserted creatively anywhere within a set of movements.`
    },
]


export const EXAMPLES: Record<string, Example> = {
  toprock: {
    title: 'toprock',
    description:
      'Toprock represents the introduction of the dancer. It shows the dancer’s style and rhythm, and how they express their energy and flavor.',
    video: 'https://www.youtube.com/embed/FCF1DUq1kUg?si=UpKyo2JpKkvfR8ll',
  },
  footwork: {
    title: 'footwork',
    description:
      'Footwork is the main vocabulary of breaking — the core part of the dance...',
    video: 'https://www.youtube.com/embed/kE7IYausgxs?si=rqpFT359108H4it4',
  },
  powermove: {
    title: 'powermove',
    description:
      'Power Moves represent all the acrobatic and dynamic movements...',
    video: 'https://www.youtube.com/embed/F1kFYJnes3E?si=P74dZIMcOxEeSHFp',
  },
  freeze: {
    title: 'freeze',
    description:
      'A Freeze represents how the dancer stops their movement...',
    video: 'https://www.youtube.com/embed/iftrdTn_oEY?si=Sw0IF1irMQ7XnQnL',
  },
};
