import Button from "@/shared/ui/button/Button";

const CategoryTags = () => {
  const tagsFavorites = [
    { id: 1, text: "Товары нашего производства", visible: true },
    { id: 2, text: "Полезное питание", visible: true },
    { id: 3, text: "Без ГМО", visible: true },
  ];

  return (
    <>
      <div className="flex gap-[24px] mb-[40px]">
        {tagsFavorites.map((tag) => (
          <Button
            key={tag.id}
            accent="greyscale"
            size="s"
            type="text-btn"
            className="items-center p-[8px_20px]"
          >
            {tag.text}
          </Button>
        ))}
      </div>
    </>
  );
};

export default CategoryTags;
