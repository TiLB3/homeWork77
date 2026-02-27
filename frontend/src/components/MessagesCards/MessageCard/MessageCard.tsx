import {Card, CardContent, CardHeader, CardMedia, styled} from "@mui/material";
import {urlAPI} from "../../../constants.ts";

const ImageCardMedia = styled(CardMedia)({
  height: 0,
  paddingTop: '56.25%',
  borderRadius: '6px',
});

interface Props {
  author: string;
  message: string;
  image: string | null;
}

const MessageCard: React.FC<Props> = ({author, message, image}) => {
  let cardImage = "";
  if (image) {
    cardImage = urlAPI + "/" + image;
  }

  return (
      <Card sx={{display: "flex", flexDirection: "column"}}>
        <CardHeader title={author} sx={{textAlign: "center"}}/>
        {image &&
          <ImageCardMedia
            image={cardImage}
            title={author}
          />
        }
        <CardContent sx={{mt: "auto"}}>
          <strong>
            {message}
          </strong>
        </CardContent>
      </Card>
  );
};

export default MessageCard;