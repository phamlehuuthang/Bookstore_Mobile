# Multi-stage Dockerfile tối ưu cho Render.com Free Tier (512MB RAM)
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app

COPY gradlew settings.gradle build.gradle ./
COPY gradle ./gradle
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon || true

COPY src ./src
RUN ./gradlew bootJar -x test --no-daemon

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/build/libs/bookstore-backend-*.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-Xms96m", "-Xmx256m", "-XX:MaxMetaspaceSize=160m", "-jar", "app.jar"]
