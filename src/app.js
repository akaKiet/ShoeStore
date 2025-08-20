const path = require('path') // ===> Để sử dụng path.join
const express = require('express'); // ===> Express
const { engine } = require('express-handlebars'); 
const morgan = require('morgan');
const route = require('./routes');
const methodOverride = require('method-override')
const session = require('express-session');
const MongoStore = require('connect-mongo');
const db = require('./config/mongoose_index')

db.connect();

const app = express();

app.use(express.static(path.join(__dirname, 'public')))

app.use(morgan('combined'));

// Session cấu hình
app.use(session({
  secret: 'shoestore_secret_key',    // Khóa bí mật
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
      mongoUrl: 'mongodb://127.0.0.1:27017/shoestore',
      collectionName: 'sessions'
  }),
  cookie: {
      maxAge: 1000 * 60 * 60 * 24 // 1 ngày
  }
}));

app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});


// Middleware để đọc form và JSON
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'))

app.engine(
  'hbs', 
  engine({ 
    extname: '.hbs',
    helpers: {
      sum: (a, b) => a + b,
    }
  })
);
app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'resources', 'views'));

route(app)

app.listen(3000, () => {
  console.log('Server running on port 3000');
});