/*

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   COMPONENT: ComponentName

   Describe the widget responsibility.

   PUBLIC
   ComponentName(QWidget *parent = nullptr): Creates the widget.

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

*/


#pragma once

// ########## EXTERNAL
#include <QWidget>


/* ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::: */


/** [Describe the widget public responsibility.] */
class ComponentName : public QWidget
{

   Q_OBJECT

public:

   /**
    * Creates the widget.
    * @param parent Optional owning parent; nullptr leaves lifetime with the caller.
    */
   explicit ComponentName(QWidget *parent = nullptr);

};
