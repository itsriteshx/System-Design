/*
We know that real world Objects show inheritance relationship where we
have parent object and child object. Child object has all the characteristics
or behaviours that parent has plus some additional characteristics/behaviours.
*/
public class Inheritance {
    static class Car {
        protected String brand;
        protected String model;
        protected boolean isEngineOn;
        protected int currentSpeed;

        public Car(String b, String m) {
            this.brand = b;
            this.model = m;
            this.isEngineOn = false;
            this.currentSpeed = 0;
        }

        // Common methods for all cars
        public void startEngine() {
            isEngineOn = true;
            System.out.println(brand + " " + model + " : Engine started.");
        }

        public void stopEngine() {
            isEngineOn = false;
            currentSpeed = 0;
            System.out.println(brand + " " + model + " : Engine turned off.");
        }

        public void accelerate() {
            if (!isEngineOn) {
                System.out.println(brand + " " + model + " : Cannot accelerate! Engine is off.");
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
    }

    static class ManualCar extends Car { // Inherits from Car
        private int currentGear; // Specific to Manual Car

        public ManualCar(String b, String m) {
            super(b, m);
            this.currentGear = 0;
        }

        // Specialized method for Manual Car
        public void shiftGear(int gear) {
            currentGear = gear;
            System.out.println(brand + " " + model + " : Shifted to gear " + currentGear);
        }
    }

    static class ElectricCar extends Car { // Inherits from Car
        private int batteryLevel; // Specific to Electric Car

        public ElectricCar(String b, String m) {
            super(b, m);
            this.batteryLevel = 100;
        }

        // Specialized method for Electric Car
        public void chargeBattery() {
            batteryLevel = 100;
            System.out.println(brand + " " + model + " : Battery fully charged!");
        }
    }

    public static void main(String[] args) {
        ManualCar myManualCar = new ManualCar("Suzuki", "WagonR");
        myManualCar.startEngine();
        myManualCar.shiftGear(1); // specific to manual car
        myManualCar.accelerate();
        myManualCar.brake();
        myManualCar.stopEngine();

        System.out.println("----------------------");

        ElectricCar myElectricCar = new ElectricCar("Tesla", "Model S");
        myElectricCar.chargeBattery(); // specific to electric car
        myElectricCar.startEngine();
        myElectricCar.accelerate();
        myElectricCar.brake();
        myElectricCar.stopEngine();
    }
}
