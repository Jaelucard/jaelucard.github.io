export type Film = {
  id: string;
  title: string;
  duration: string;
  type: string;
  description: string;
  poster?: string;
};

export const media = '/media/rascasse';

export const showreel: Film = {
  id: 'showreel',
  poster: 'spa',
  title: 'Rascasse showreel',
  duration: '00:20',
  type: 'Studio reel',
  description: 'A climb through Eau Rouge, a fight for the last corner at Sepang and the two racing lines that form the Rascasse mark.',
};

export const films: Film[] = [
  {
    id: 'spa',
    title: 'Spa-Francorchamps',
    duration: '00:08',
    type: 'Circuit film',
    description: 'The camera slips past the bull at Spielberg and comes out inches above the kerb at Spa. As the car pulls away, you can see how steep the climb is through Eau Rouge and Raidillon.',
  },
  {
    id: 'sepang',
    title: 'Sepang, Turn 15',
    duration: '00:27',
    type: 'Race film',
    description: 'The last corner, in the wet. I cut between the two cockpits and the trackside cameras to show how little of the other car each driver can see through the spray.',
  },
  {
    id: 'marina',
    title: 'Marina',
    duration: '00:09',
    type: 'Motion identity',
    description: 'I traced two racing lines through the same corner to draw the R in Rascasse. For the Instagram launch, I wanted the viewer to follow the light around the bend before seeing the full logo.',
  },
];

export const cuts = [
  { start: 0, label: 'Spa' },
  { start: 5.5, label: 'Sepang' },
  { start: 16.5, label: 'Marina' },
];
