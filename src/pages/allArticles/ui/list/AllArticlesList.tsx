import Container from "@/widgets/container/Container";
import { articles } from "@/entities/articles/articles";
import Button from "@/shared/ui/button";

const AllArticlesList = () => {
  return (
    <>
      <div>
        <Container>
          <div className="grid grid-cols-3 gap-[40px] max-[1300px]:grid-cols-2 max-[767px]:grid-cols-1">
            {articles.map((article) => {
              return (
                <div
                  key={article.id}
                  className="flex flex-col w-[100%] h-[420px] bg-[#fff] rounded-[4px] cursor-pointer hover:shadow-[4px_8px_16px_rgba(255,102,51,0.2)] transition-all"
                >
                  <img
                    className="rounded-tl-[4px] h-[162px] rounded-tr-[4px]"
                    src={article.img}
                    alt="article-image"
                  />
                  <div className="flex grow flex-col p-[10px]">
                    <div className="text-[12px] leading-[150%] text-[#8F8F8F] mb-[10px]">
                      {article.date}
                    </div>
                    <div className="text-[18px] leading-[150%] text-[#414141] font-bold mb-[10px]">
                      {article.title}
                    </div>
                    <div className="text-[16px] leading-[150%] text-[#414141]">
                      {article.desc}
                    </div>
                    <Button
                      size="m"
                      type="text-btn"
                      accent="secondaryDisabled"
                      className="w-[150px] justify-center mt-[auto] p-[8px_16px] text-[16px] leading-[150%]"
                    >
                      Подробнее
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
};

export default AllArticlesList;
