import { Entity, Column, PrimaryGeneratedColumn ,CreateDateColumn,UpdateDateColumn , DeleteDateColumn , BeforeInsert , BeforeUpdate} from 'typeorm';
import * as bcrypt from 'bcrypt';

@Entity('USR_MAIN')
export class UserProfile {

    @PrimaryGeneratedColumn({ name: 'USER_ID' })
    userId: number;

    @Column({ name: 'USER_ID_CARD_NO', nullable: true })
    userIdCardNo: string; // หมายเลขบัตรประชาชน

    @Column({ name: 'USER_PREFIX_ID' , nullable: true, default: null })
    userPrefixId: number; //id คำนำหน้าชื่อ จาก master Prefix

    @Column({ name: 'USER_FNAME' , nullable: true, default: null })
    userFname: string; //ชื่อ TH

    @Column({ name: 'USER_LNAME' , nullable: true, default: null })
    userLname: string; //สกุล TH

    @Column({ name: 'USER_FNAME_EN' , nullable: true, default: null })
    userFnameEn: string; //ชื่อ EN

    @Column({ name: 'USER_LNAME_EN' , nullable: true, default: null })
    userLnameEn: string; //สกุล EN

    @Column({ name: 'USER_USERNAME' , nullable: true, default: null })
    username: string; //username

    @Column({ name: 'USER_PASSWORD' , nullable: true, default: null, select: false }) // เพิ่ม select: false
    password: string;

    // Hook นี้จะทำงานก่อนที่ข้อมูลจะถูก insert ลง DB
    @BeforeInsert()
    @BeforeUpdate()
    async hashPassword() {
        // เช็คว่ามีการส่ง password มาหรือไม่ (ป้องกันกรณี update field อื่น)
        if (this.password) {
            this.password = await bcrypt.hash(this.password, 10);
        }
    }

    @Column({ name: 'USER_EMAIL' , nullable: true, default: null })
    userEmail: string; // EMAIL หลัก

    @Column({ name: 'USER_EMAIL_RESERVE' , nullable: true, default: null })
    userEmailReserve: string; // EMAIL สำรอง

    @Column({ name: 'USER_TEL' , nullable: true, default: null })
    userTel: string; // เบอร์มือ หลัก

    @Column({ name: 'USER_TEL_RESERVE' , nullable: true, default: null })
    userTelReserve: string; // เบอร์มือ สำรอง

    //โครงสร้าง
    @CreateDateColumn({ name: 'CREATE_DATE'})
    createDate: Date;
    @UpdateDateColumn({ name: 'UPDATE_DATE'})
    updateDate: Date;
    @Column({ name: 'CREATE_BY', nullable: true, default: null })
    createBy: number;
    @Column({ name: 'UPDATE_BY', nullable: true, default: null })
    updateBy: number;
    @Column({ name: 'IS_ACTIVE', default: true })
    isActive: boolean;

    // soft Delete
    @DeleteDateColumn({ name: 'DELETE_AT' })
    deletedAt?: Date;
}