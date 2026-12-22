/*
Encapsulation says 2 things:
1. An Object's Characteristics and its behaviour are encapsulated together
   within that Object.
2. All the characteristics or behaviours are not for everyone to access.
   Object should provide data security.

We follow above 2 pointers about Object of real world in programming by:
1. Creating a class that acts as a blueprint for Object creation. Class contains
   all the characteristics (class variables) and behaviour (class methods) in one block,
   encapsulating it together.
2. We introduce access modifiers (public, private, protected) to provide data
   security to the class members.
*/
public class Encapsulation {
    static class SportsCar {
        private String brand;
        private String model;
        private boolean isEngineOn;
        private int currentSpeed;
        private int currentGear;

        // Introduce new variable to explain setters
        private String tyreCompany;

        public SportsCar(String b, String m) {
            this.brand = b;
            this.model = m;
            this.isEngineOn = false;
            this.currentSpeed = 0;
            this.currentGear = 0;
            this.tyreCompany = "MRF";
        }

        public int getSpeed() {
            return currentSpeed;
        }

        public String getTyreCompany() {
            return tyreCompany;
        }

        public void setTyreCompany(String tyreCompany) {
            this.tyreCompany = tyreCompany;
        }

        public void startEngine() {
            isEngineOn = true;
            System.out.println(brand + " " + model + " : Engine starts with a roar!");
        }

        public void shiftGear(int gear) {
            if (!isEngineOn) {
                System.out.println(brand + " " + model + " : Engine is off! Cannot Shift Gear.");
                return;
            }
            currentGear = gear;
            System.out.println(brand + " " + model + " : Shifted to gear " + currentGear);
        }

        public void accelerate() {
            if (!isEngineOn) {
                System.out.println(brand + " " + model + " : Engine is off! Cannot accelerate.");
                return;
            }
            currentSpeed += 20;
            System.out.println(brand + " " + model + " : Accelerating to " + currentSpeed + " km/h");
        }

        public void brake() {
            currentSpeed -= 20;
            if (currentSpeed < 0) currentSpeed = 0;
            System.out.println(brand + " " + model + " : Braking! Speed is now " + currentSpeed + " km/h");
        }

        public void stopEngine() {
            isEngineOn = false;
            currentGear = 0;
            currentSpeed = 0;
            System.out.println(brand + " " + model + " : Engine turned off.");
        }
    }

    public static void main(String[] args) {
        SportsCar mySportsCar = new SportsCar("Ford", "Mustang");

        mySportsCar.startEngine();
        mySportsCar.shiftGear(1);
        mySportsCar.accelerate();
        mySportsCar.shiftGear(2);
        mySportsCar.accelerate();
        mySportsCar.brake();
        mySportsCar.stopEngine();

        // Setting arbitrary value to speed (compile error because currentSpeed is private):
        // mySportsCar.currentSpeed = 500;
        // System.out.println("Current Speed of My Sports Car is set to " + mySportsCar.currentSpeed);

        System.out.println("Current Speed of My Sports Car is " + mySportsCar.getSpeed());
    }
}
