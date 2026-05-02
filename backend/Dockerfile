FROM php:8.3-cli-alpine

WORKDIR /app

RUN docker-php-ext-install pdo_mysql

COPY . .

RUN mkdir -p uploads/slider

EXPOSE 8000

CMD ["php", "-S", "0.0.0.0:8000", "router.php"]
