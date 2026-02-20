import { useMutation } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const FullRecipePage = () => {
  const { id } = useParams();
  const [displayData, setDisplayData] = useState("");
  const [displayTitle, setDisplayTitle] = useState("");
  const [displayImage, setDisplayImage] = useState("");

  const { mutate } = useMutation({
    mutationFn: () =>
      fetch(
        `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=false&apiKey=${import.meta.env.VITE_API_KEY}
`
      ).then((res) => res.json()),
    onSuccess: (data: any) => {
      console.log(data);
      setDisplayData(data.summary);
      setDisplayTitle(data.title);
      setDisplayImage(data.image);
    },
  });

  useEffect(() => {
    mutate();
  }, []);

  return (
    <div className="fullrecipepage">
      <>
        <h2 className="recipe-title">{displayTitle}</h2>
        <div
          className="recipe-summary"
          dangerouslySetInnerHTML={{ __html: displayData }}
        />
        <br />
        <img src={displayImage} alt={displayTitle} className="recipe-image" />
      </>
    </div>
  );
};

export default FullRecipePage;
