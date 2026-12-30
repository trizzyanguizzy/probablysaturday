// Everything you'll normally change lives here. Save it on GitHub and the site updates itself in a minute or two.
export default {
  // The site's address. Change this if you buy a domain or move to probablysaturday.github.io.
  url: 'https://trizzyanguizzy.github.io/probablysaturday/',
  // Turn this on when the first plan is for sale. It lets Google list the site.
  launched: false,
  youtube: '',   // 'https://www.youtube.com/@probablysaturday' once the channel exists
  email: '',     // shown for questions and order help
  plans: [
    {
      id: 'workbench', name: 'The Workbench', price: 5,
      buyUrl: '',   // paste the Payhip product link here and the Buy button turns on
      video: '',    // paste the YouTube link to the build
      size: '72" wide, 24" deep, 36" tall', pages: 15, steps: 7,
      line: 'Six feet of bench that sits on solid wood, not on screws.',
      about: ['Each leg is two boards glued together with gaps cut into the stack. The frames drop into those gaps, so the weight runs straight down through wood to the floor.', 'Every cut is a straight cut. There are no pocket holes and no special jigs.'],
      buy: ['8 2x4s, 8 feet long', '2 2x6s, 8 feet long', '1 sheet of ¾" plywood', '3" and 2½" construction screws', 'Wood glue', 'Stain, if you want it'],
      tools: ['Miter saw or circular saw', 'Drill', 'Sander or sanding block', 'Tape measure and pencil', 'Speed square', 'Safety glasses, ear protection and a dust mask'],
    },
    {
      id: 'shoe-rack', name: 'The Shoe Rack', price: 5, buyUrl: '', video: '',
      size: '42" wide, 15½" deep, 69¼" tall', pages: 14, steps: 6,
      line: 'Room for about 28 pairs in three and a half feet of wall.',
      about: ['Twenty-four identical blocks set the height of every shelf, so there’s almost nothing to measure while you build.', 'It screws to the wall studs, and the plan shows you how. It’s tall and shallow, so that step isn’t optional.'],
      buy: ['10 2x4s, 8 feet long', '1 sheet of ¾" plywood', '2½" construction screws', '1⅝" wood screws', '3½" structural screws for the wall', 'Wood glue and stain'],
      tools: ['Miter saw or circular saw', 'Drill', 'Sander or sanding block', 'Tape measure and pencil', 'Speed square', 'Stud finder and level', 'Safety glasses, ear protection and a dust mask'],
    },
  ],
};
