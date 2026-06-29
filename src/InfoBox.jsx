import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';

function InfoBox({ info }) {
    return (
        <>
            <div className="CardContainer">
                <Card sx={{ maxWidth: 345 }}>
                    <CardActionArea>
                        <CardMedia
                            component="img"
                            height="140"
                            image="https://media.istockphoto.com/id/1325033552/photo/cloudscape.jpg?s=2048x2048&w=is&k=20&c=_Fs2x3YSNQUXPedGcpOSDa2FrVYDkPZHLDvbFCnjXGk="
                            alt="green iguana"
                        />
                        <CardContent>
                            <Typography gutterBottom variant="h5" component="div">
                                {info.city}
                            </Typography>
                            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                <p>
                                    Temperature = {info.temp}&deg;C <br />
                                    Maximum Temperature = {info.tempMax}&deg;C <br />
                                    Minimum Temperature = {info.tempMin}&deg;C <br />
                                    Feels Like = {info.feelsLike}&deg;C <br />
                                    Weather = {info.weather}
                                </p>
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>

            </div>



        </>
    )
}

export { InfoBox };