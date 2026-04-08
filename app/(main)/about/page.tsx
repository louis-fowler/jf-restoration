const SERVICES = [
  {
    heading: "Small Restorations",
    text: [
      "Small restorations include things like loose drawers, wobbly tables, wobbly chairs, filling and patching. These are issues that can happen in their lifetime that perhaps a new owner wants dealt with before they start a new chapter.",
      "When undertaking any work we aim to restore and preserve the item as close to its original state as possible.",
    ],
    image:
      "https://placehold.co/600x450/c8b89a/796554?text=Small+Restorations",
    reverse: false,
  },
  {
    heading: "Complete Overhaul",
    text: [
      "Sometimes your piece needs a little more than just a touch up. John Fowler is very proficient in working with the extensive structural issues that furniture can encounter — leaving them as good as the day they were made.",
    ],
    image:
      "https://placehold.co/600x450/8b5e3c/f5ece4?text=Complete+Overhaul",
    reverse: true,
  },
  {
    heading: "French Polish / Shellac Finish",
    text: [
      "Many fine pieces of the 20th century display the French polish shellac finish — to the untrained eye it can appear to simply need a clean. French polish requires skilled hands and an understanding of how to repair its unique nature without losing a patina that has taken years to develop.",
    ],
    image:
      "https://placehold.co/600x450/d4b896/8b6644?text=French+Polish",
    reverse: false,
  },
];

export default function AboutPage() {
  return (
    <div className="page">
      <div className="container">
        <div className="about-intro">
          <h1 className="about-intro__heading">What we do</h1>
          <p className="about-intro__text">
            With over 25 years of experience, John Fowler has worked in many
            areas of the furniture restoration industry.
          </p>
        </div>

        {SERVICES.map((service) => (
          <div
            key={service.heading}
            className={[
              "about-section",
              service.reverse ? "about-section--reverse" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <img
              src={service.image}
              alt={service.heading}
              className="about-section__image"
            />
            <div>
              <h2 className="about-section__heading">{service.heading}</h2>
              {service.text.map((para, i) => (
                <p key={i} className="about-section__text">
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
