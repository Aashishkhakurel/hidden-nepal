//program to store title publication Nd price of a book in datafile "book.txt" and also read and display data
import java.util.Scanner;
class Book
{
    String title;
    String publication;
    double price;
    void getdata()
    {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter title of book:");
        title=sc.nextLine();
        System.out.println("Enter publication of book:");
        publication=sc.nextLine();
        System.out.println("Enter price of book:");
        price=sc.nextDouble();
    }
    void display()
    {
        System.out.println("Title:"+title);
        System.out.println("Publication:"+publication);
        System.out.println("Price:"+price);
    }
}
public class BookData {
    public static void main(String[] args) {
        Book b=new Book();
        b.getdata();
        b.display();
    }   
}  