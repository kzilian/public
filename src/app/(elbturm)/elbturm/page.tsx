import Figure from "@/components/elbturm/Figure";
import Highlight from "@/components/elbturm/Highlight";
import VideoIntro from "@/components/elbturm/VideoIntro";
import { getImage } from "@/lib/images";
import { mediaPath } from "@/lib/paths";
import styles from "@/styles/elbturm/page.module.css";

export default function ElbturmPage() {
  return (
    <>
      <VideoIntro
        src={mediaPath("elbturm", "intro.mp4")}
        poster={getImage("elbturm", "intro-poster").large}
        text="The tower is still not finished."
      />
      <main className={styles.page}>
        <p>
          In Summer 2025, the City of Hamburg has the unique chance to repurchase{" "}
          <Highlight popup="100200m2">100,200 m2</Highlight> of buildable area in the middle of the city and
          turn private failure into a public asset.
        </p>

        <Figure file="facade.avif" alt="The Elbtower with its new façade" boost={1.2} eager />

        <p>
          We are talking about the <Highlight popup="elbtower">Elbtower</Highlight>. An unfinished office
          building situated prominently at the entrance to Hamburg on an island in the Elbe. Hamburg can buy
          back the <Highlight popup="site">site</Highlight> including the built mass worth over 300 million
          euros for the original selling price - minus a security: 117 million euros for 100,200m2 is a{" "}
          <Highlight popup="gooddeal">good deal</Highlight>. The area will be{" "}
          <Highlight popup="zoned">zoned</Highlight> and redistributed via the{" "}
          <Highlight popup="heritablebuilding">heritable building right</Highlight>. A type of land allocation
          that already exists. The annual returns, about{" "}
          <Highlight popup="1million">1 million euros</Highlight>, flow back into maintenance and upkeep.
        </p>

        <p>
          Hamburg will invest <Highlight popup="40million">40 million euros</Highlight> to extend the
          city&apos;s infrastructure and ensure connections to electricity, water and sewage. The areas,
          removed from speculation, will become part of urban reality again.
        </p>

        <Figure file="void.avif" alt="The open base of the tower with a spiral staircase" boost={1.2} />

        <h2>This empty space was the origin of everything.</h2>

        <p>
          The empty tower can be perceived as a failure. But precisely because it has failed it now offers
          empty spaces that would never exist in a city that obeys market logic. Hamburg will be able to build
          the <Highlight popup="museum">Natural History Museum</Highlight> itself and create social value
          rather than submitting to the creation of purely economic value.
        </p>

        <h2>A ruin worth living.</h2>

        <p>
          By building a <Highlight popup="facade">façade</Highlight>, a protective layer is created. Behind it
          thus: air that can be used, space that can be owned. Within anything can be realized. Bedrooms can
          be the size of a bed and kitchens, studies, living rooms can expand. Building standards no longer
          play a role within the walls of a home.
        </p>

        <Figure file="apartment.avif" alt="A kitchen and dining table behind the new façade" boost={1.1} />

        <h2>Space is an essential resource. It cannot be a commodity.</h2>

        <Figure
          file="groundfloor.avif"
          alt="A new face to the riverbank: the open ground floor of the tower"
        />

        <p>
          As a result of artificially created demand, the <Highlight popup="vacancy">vacancy</Highlight> rate
          for office buildings in Hamburg is currently 6.6%. This is 2% higher than the German average. At the
          same time, there is a shortage of living space. If we want to{" "}
          <Highlight popup="generic">prevent the city from becoming generic and bland</Highlight>, real needs
          and real users can no longer be pushed aside. <Highlight popup="Landbanking">Landbanking</Highlight>{" "}
          should be abolished. At the beginning of the 21st century, Germany privatized a large part of its
          remaining housing stock. Today, 94% of housing is part of the private sector. In order to keep pace
          with the private market, Hamburg has become private itself. This enables it to take credits,
          generate returns, make profits and reinvest. In the end, however,{" "}
          <Highlight popup="debts">debts</Highlight> and <Highlight popup="risks">risks</Highlight> are always
          secured by the state. The{" "}
          <Highlight popup="stateseparation">separation of the private market and the state</Highlight> has
          been purely fictitious for as long as debt has existed, i.e. since time immemorial.
        </p>

        <p>
          Cycles of speculation have mutually amplified each other. The current real estate crisis can no
          longer be ignored, nor countered by the measures that have lead to it. The Elbtower and the{" "}
          <Highlight popup="schwabenlandtower">Schwabenlandtower</Highlight> are just two of many examples
          where system <Highlight popup="failure">failure</Highlight> reveals itself. Precisely because
          speculation is based on scarcity, it has produced half-finished spaces in the wrong places. These
          failed projects are a burden. However, what failed is not necessarily the buildings themselves, but
          the abstract <Highlight popup="financialmechanisms">financial mechanisms</Highlight> that stand
          behind it. Our <Highlight popup="unfinished">unfinished</Highlight> structures can become something
          that is not yet there, that hasn&apos;t even been thought of and that might never be there
          completely.
        </p>

        <h2>Private failure can be redeemed to the public good.</h2>

        <Figure file="museum.avif" alt="View into the former courtyard, now the Natural History Museum" />
      </main>
    </>
  );
}
