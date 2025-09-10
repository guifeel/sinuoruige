import Wrapper from "@/layout/wrapper";
import { teamData } from "@/data";
import TeamDetailsMain from "@/components/team-details";

export const metadata = {
  title: "团队 - 消防与电力工程服务",
};

const TeamDetailsPage = () => {
  const item = teamData[1];
  return (
    <Wrapper>
      <TeamDetailsMain team={item} />
    </Wrapper>
  );
};

export default TeamDetailsPage;
