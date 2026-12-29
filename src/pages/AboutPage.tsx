import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import NarrowPage from "../components/NarrowPage.tsx";
import PageTitle from "../components/PageTitle.tsx";
import { reviewFormUrl } from "../data/index.ts";

function Section({
  heading,
  children,
}: {
  heading: string;
  children: ReactNode;
}) {
  return (
    <Box component="section" sx={{ mt: 5 }}>
      <Typography variant="h2" gutterBottom>
        {heading}
      </Typography>
      <Stack spacing={2}>{children}</Stack>
    </Box>
  );
}

export default function AboutPage() {
  return (
    <NarrowPage>
      <PageTitle>Om Filmkalendern</PageTitle>
      <Typography>
        Den här sidan är en filmkalender - precis som namnet föreslår. Varje
        månad kommer en ny film tillkännages. Det är då upp till dig att avgöra
        om du vill titta på och vara med och betygsätta just den filmen.
        Personligen tycker jag det kan finnas något charmigt i att ta sig an en
        film och veta så lite om den som bara möjligt. Hemsidan är därför
        framclaudad för att uppmuntra just detta. På startsidan - Kalendern -
        kommer du aldrig att se något annat än filmens affisch, titel och
        premiärår. På filmsidan finns det lite mer information om filmen för den
        nyfikne, och så småningom kommer även recensionerna dyka upp där, gömda
        bakom ytterligare ett knapptryck.
      </Typography>

      <Section heading="Filmerna och urvalsprocessen">
        <Typography>
          För att få fram de tolv filmerna genomgick vi en mindre process. I
          första steget fick vi på egen kammare filura på filmer vi tyckte kunde
          vara av intresse. Efter någon dags betänketid resulterade det hela i
          en lista på 25 filmer.
        </Typography>
        <Typography>
          I steg två fick vi sedan tolv röster var att fördela bland filmerna.
          Den enda hårda regeln vi hade var att ingen regissör fick förekomma
          två gånger, men även mjukare regler beaktades - såsom att försöka få
          en spridning i genrer eller när filmen hade premiär. Efter att vi
          placerat ut våra röster hade vi turligt nog landat i exakt tolv filmer
          som fått två eller fler röster, vilket gjorde det lätt för oss och vi
          slapp bråka med varandra.
        </Typography>
        <Typography>
          Min förhoppning är att filmerna ska ha en så pass stor spridning att
          alla i alla fall kommer uppskatta något. Vissa filmer tror jag är för
          de flesta kända sedan tidigare medan andra kan vara desto mer anonyma
          och med det eventuellt svårare att få tag på.
        </Typography>
      </Section>

      <Section heading="Betyg och recension">
        <Typography>
          För att betygsätta och recensera en film klickar du på{" "}
          <Link href={reviewFormUrl} target="_blank" rel="noopener">
            länken
          </Link>{" "}
          som leder dig till ett Google-formulär. Även om både för- och
          efternamn är obligatoriska att fylla i väljer du själv vad du ska
          heta. Mitt tips är dock att du väljer samma för- och efternamn varje
          gång du recenserar en film. På så vis kan vi andra se vilka filmer du
          betygsatt. På sidan visas bara ditt förnamn och dina initialer. Utöver
          namnet är det bara obligatoriskt att sätta ett betyg. En kommentar eller
          recension, om man så vill, är frivillig.
        </Typography>
        <Typography>
          Det är din senaste recension av en film som visas. Det betyder att om
          du vill ändra ditt betyg och kommentar är det bara att recensera samma
          film igen.
        </Typography>
        <Typography>
          Jag uppdaterar sidan med nya recensioner manuellt, så ibland kan det
          dröja innan din syns.
        </Typography>
      </Section>
    </NarrowPage>
  );
}
