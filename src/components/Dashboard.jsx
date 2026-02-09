import { Card, CardContent, Button, Typography } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";
import BrushIcon from "@mui/icons-material/Brush";
import ViewQuiltIcon from "@mui/icons-material/ViewQuilt";

const Dashboard = () => {
  return (
    <div className="container py-5">

      {/* Header */}
      <div className="text-center mb-5 p-5 rounded-4 bg-gradient-to-r from-slate-900 to-slate-700 text-white shadow">
        <h1 className="fw-bold">Frontend Framework Dashboard</h1>
        <p className="mt-2">
          Built using React • Bootstrap • Tailwind CSS • Material UI
        </p>
      </div>

      {/* Bootstrap Section */}
      <section className="mb-5">
        <h3 className="mb-3">Bootstrap Controls</h3>
        <div className="d-flex flex-wrap gap-3">
          <button className="btn btn-primary">Primary</button>
          <button className="btn btn-success">Success</button>
          <button className="btn btn-danger">Danger</button>
          <button className="btn btn-outline-dark">Outline</button>
        </div>
      </section>

      {/* Tailwind Section */}
      <section className="mb-5">
        <h3 className="mb-3">Tailwind Actions</h3>
        <div className="flex flex-wrap gap-4">
          <button className="bg-indigo-600 hover:bg-indigo-800 text-white px-5 py-2 rounded-lg shadow">
            Publish
          </button>
          <button className="bg-emerald-500 text-white px-5 py-2 rounded-full shadow">
            Approved
          </button>
          <button className="border-2 border-pink-500 text-pink-500 px-5 py-2 rounded-lg hover:bg-pink-500 hover:text-white">
            Outline
          </button>
        </div>
      </section>

      {/* Material UI Cards */}
      <section>
        <h3 className="mb-4">Framework Overview</h3>
        <div className="row g-4">

          <div className="col-md-4">
            <Card className="h-100 shadow">
              <CardContent>
                <CodeIcon fontSize="large" />
                <Typography variant="h6" className="mt-2">
                  React JS
                </Typography>
                <Typography variant="body2">
                  Component-based architecture for scalable apps.
                </Typography>
                <Button variant="contained" className="mt-3">
                  Learn React
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="col-md-4">
            <Card className="h-100 shadow">
              <CardContent>
                <ViewQuiltIcon fontSize="large" />
                <Typography variant="h6" className="mt-2">
                  Bootstrap
                </Typography>
                <Typography variant="body2">
                  Responsive grid & ready-made UI utilities.
                </Typography>
                <Button variant="outlined" color="success" className="mt-3">
                  Explore
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="col-md-4">
            <Card className="h-100 shadow">
              <CardContent>
                <BrushIcon fontSize="large" />
                <Typography variant="h6" className="mt-2">
                  Tailwind CSS
                </Typography>
                <Typography variant="body2">
                  Utility-first modern CSS framework.
                </Typography>
                <Button variant="contained" color="secondary" className="mt-3">
                  Try Now
                </Button>
              </CardContent>
            </Card>
          </div>

        </div>
      </section>

    </div>
  );
};

export default Dashboard;
