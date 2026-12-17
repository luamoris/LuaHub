/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: InfoCard

   Displays a title and an action.

   PUBLIC
   InfoCard(QWidget *parent = nullptr): Creates the widget.
   void setTitle(const QString &title): Updates the title.
   void activated(): Reports the action.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## EXTERNAL
#include <QString>
#include <QWidget>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


class QLabel;

/** Presents a title and an action using parent-owned child widgets. */
class InfoCard : public QWidget
{

   Q_OBJECT

public:

   /**
    * Creates the widget with optional parent ownership.
    * @param parent Owning parent, or nullptr for caller-managed lifetime.
    */
   explicit InfoCard(QWidget *parent = nullptr);

   /**
    * Updates the displayed title.
    * @param title Plain text to display; an empty title clears the label.
    */
   void setTitle(const QString &title);


signals:

   /** Reports activation by the user. */
   void activated();


private:

   /** Child label owned by this widget. */
   QLabel *titleLabel_;

};
