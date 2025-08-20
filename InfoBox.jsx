import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './InfoBox.css';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import ErrorIcon from '@mui/icons-material/Error';

export default function InfoBox({ info }) {
  let INIT_URL =
    'https://www.shutterstock.com/shutterstock/videos/1106937277/thumb/1.jpg?ip=x480';

  let HOT_URL =
    'https://images.unsplash.com/photo-1504370805625-d32c54b16100?q=80&w=2664&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
  let COLD_URL =
    'https://images.unsplash.com/photo-1612208695882-02f2322b7fee?q=80&w=2748&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
  let RAIN_URL =
    'https://images.unsplash.com/photo-1530834341564-d8ae6d7e25a7?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

  return (
    <div className="InfoBox">
      <div className="cardContainer">
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={
              info.humidity > 80
                ? RAIN_URL
                : info.temp === 'N/A'
                ? INIT_URL
                : info.temp > 16
                ? HOT_URL
                : COLD_URL
            }
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city + ' '}
              {info.humidity > 80 ? (
                <ThunderstormIcon />
              ) : info.temp === 'N/A' ? (
                <ErrorIcon />
              ) : info.temp > 16 ? (
                <SunnyIcon />
              ) : (
                <AcUnitIcon />
              )}
            </Typography>
            <Typography
              variant="body2"
              sx={{ color: 'text.secondary' }}
              component={'span'}
            >
              <div>Temprature = {info.temp}&deg;C</div>
              <br />
              <div>Humidity = {info.humidity}%</div>
              <br />
              <div>Min Temp = {info.tempMin}&deg;C</div>
              <br />
              <div>Max Temp = {info.tempMax}&deg;C</div>
              <br />
              <p>
                Weather can be described as <strong>{info.weather}</strong> and
                feelslike <strong>{info.feelslike}&deg;C</strong>.
              </p>
            </Typography>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
