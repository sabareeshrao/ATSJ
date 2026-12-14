FROM eclipse-temurin:21-jre
WORKDIR /app
COPY target/imagery-worker.jar app.jar
ENTRYPOINT ["java","-jar","app.jar"]
